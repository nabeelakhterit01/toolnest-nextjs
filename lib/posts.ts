import 'server-only';
import {editorialPosts} from './editorial-posts';
export type Post={id:string;slug:string;title:string;excerpt:string;content:string;category:string;status:'draft'|'published';createdAt:string;updatedAt:string;seoTitle:string;seoDescription:string;featuredImage:string};
type CategoryRow={id:string;name:string;slug:string};
type PostRow={id:string;slug:string;title:string;excerpt:string;content:string;category_id:string|null;status:'draft'|'published';created_at:string;updated_at:string;seo_title:string|null;seo_description:string|null;featured_image:string|null;blog_categories?:{name:string}|{name:string}[]|null};
const config=()=>{const url=process.env.SUPABASE_URL?.replace(/\/$/,'');const key=process.env.SUPABASE_SECRET_KEY;if(!url||!key)throw new Error('SUPABASE_URL and SUPABASE_SECRET_KEY must be configured');return {url,key}};
async function request<T>(resource:string,init:RequestInit={}):Promise<T>{const {url,key}=config();const response=await fetch(url+'/rest/v1/'+resource,{...init,cache:'no-store',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',...init.headers}});if(!response.ok){const message=await response.text();throw new Error('Supabase request failed ('+response.status+'): '+message.slice(0,350))}if(response.status===204)return undefined as T;return response.json() as Promise<T>}
const normalize=(row:PostRow):Post=>({id:row.id,slug:row.slug,title:row.title,excerpt:row.excerpt,content:row.content,category:Array.isArray(row.blog_categories)?row.blog_categories[0]?.name||'Guides':row.blog_categories?.name||'Guides',status:row.status,createdAt:row.created_at,updatedAt:row.updated_at,seoTitle:row.seo_title||'',seoDescription:row.seo_description||'',featuredImage:row.featured_image||''});
const select='id,slug,title,excerpt,content,category_id,status,created_at,updated_at,seo_title,seo_description,featured_image,blog_categories(name)';
export async function getPosts():Promise<Post[]>{const rows=await request<PostRow[]>('blog_posts?select='+encodeURIComponent(select)+'&order=created_at.desc');return rows.map(normalize)}
// Public requests must not wait indefinitely for an upstream database response.
// Share concurrent reads within this process; do not cache unpublished/admin data.
let publicPostsInFlight:Promise<Post[]>|undefined;
async function loadPublishedPosts():Promise<Post[]>{
 let existing:Post[]=[];
 try{
  const rows=await request<PostRow[]>('blog_posts?select='+encodeURIComponent(select)+'&status=eq.published&order=created_at.desc',{signal:AbortSignal.timeout(5000)});
  existing=rows.map(normalize);
 }catch(error){console.error('Published Supabase posts unavailable; showing bundled editorial guides',error)}
 const editorialSlugs=new Set(editorialPosts.map(p=>p.slug));
 return [...existing.filter(p=>!editorialSlugs.has(p.slug)),...editorialPosts];
}
export function publishedPosts():Promise<Post[]>{
 if(!publicPostsInFlight){
  publicPostsInFlight=loadPublishedPosts().finally(()=>{publicPostsInFlight=undefined});
 }
 return publicPostsInFlight;
}
async function categoryId(name:string):Promise<string>{const safe=name.trim().slice(0,80)||'Guides';const slug=safe.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'guides';const rows=await request<CategoryRow[]>('blog_categories?select=id,name,slug&slug=eq.'+encodeURIComponent(slug));if(rows.length)return rows[0].id;const created=await request<CategoryRow[]>('blog_categories',{method:'POST',headers:{Prefer:'return=representation'},body:JSON.stringify([{name:safe,slug}])});return created[0].id}
export async function createPost(post:Post):Promise<Post>{const category_id=await categoryId(post.category);const rows=await request<PostRow[]>('blog_posts?select='+encodeURIComponent(select),{method:'POST',headers:{Prefer:'return=representation'},body:JSON.stringify([{id:post.id,slug:post.slug,title:post.title,excerpt:post.excerpt,content:post.content,category_id,status:post.status,seo_title:post.seoTitle,seo_description:post.seoDescription,featured_image:post.featuredImage||null,published_at:post.status==='published'?new Date().toISOString():null}])});return normalize(rows[0])}
export async function updatePost(post:Post):Promise<Post>{const category_id=await categoryId(post.category);const rows=await request<PostRow[]>('blog_posts?id=eq.'+encodeURIComponent(post.id)+'&select='+encodeURIComponent(select),{method:'PATCH',headers:{Prefer:'return=representation'},body:JSON.stringify({slug:post.slug,title:post.title,excerpt:post.excerpt,content:post.content,category_id,status:post.status,seo_title:post.seoTitle,seo_description:post.seoDescription,featured_image:post.featuredImage||null,published_at:post.status==='published'?new Date().toISOString():null})});if(!rows.length)throw new Error('Article not found');return normalize(rows[0])}
export async function deletePost(id:string):Promise<void>{await request<void>('blog_posts?id=eq.'+encodeURIComponent(id),{method:'DELETE',headers:{Prefer:'return=minimal'}})}
