import WorkMarketingPage, { generateMetadata as marketingMetadata } from '../../[locale]/products/setu-workspace/page';
import { crewglobe } from '../../../lib/crewglobe-brand.mjs';
export async function generateMetadata(props) {
 const metadata = await marketingMetadata(props);
 return {...metadata, icons:{icon:crewglobe.origin+crewglobe.favicon}};
}
export default function Page({ params }) {
 return <WorkMarketingPage params={params} dedicated/>;
}
