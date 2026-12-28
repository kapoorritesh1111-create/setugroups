import WorkMarketingPage, { generateMetadata as marketingMetadata } from '../../../[locale]/products/setu-workspace/page';
// Dedicated Georgian fallback has static host-specific metadata and never trusts inbound Host headers.
export async function generateMetadata(props) {
 const metadata=await marketingMetadata(props);
 const origin='https://crewglobe.ge';
 const localize=value=>typeof value==='string'?value.replace(/^https:\/\/crewglobe\.com(?=\/|$)/,origin):value;
 return {...metadata,metadataBase:new URL(origin),icons:{icon:'/favicon.ico'},alternates:{canonical:localize(metadata.alternates.canonical),languages:{...Object.fromEntries(Object.entries(metadata.alternates.languages).map(([locale,url])=>[locale,localize(url)])),'x-default':origin+'/ka'}},openGraph:{...metadata.openGraph,url:localize(metadata.openGraph.url),images:metadata.openGraph.images.map(img=>({...img,url:localize(img.url)}))}};
}
export default function Page({params}) {return <WorkMarketingPage params={params} dedicated/>;}
