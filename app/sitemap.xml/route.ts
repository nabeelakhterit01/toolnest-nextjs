import {publishedPosts} from '@/lib/posts';
import {blogEntries,toolEntries,shardIds,indexXml,xmlResponse} from '@/lib/sitemap-data';
export const dynamic='force-dynamic';
export async function GET(){const posts=await publishedPosts();return xmlResponse(indexXml(shardIds(toolEntries().length,blogEntries(posts).length)))}
