import ProductPages from '../../ProductPages';
import {standaloneMetadata} from '../../StandaloneMarketing';
import {workPages} from '../../../../../lib/work-route.mjs';
export const dynamicParams=false;
export function generateStaticParams(){return workPages.map(page=>({page}));}
export async function generateMetadata({params}){
 const {locale,page}=await params;
 return standaloneMetadata(locale,'https://crewglobe.ge',page);
}
export default function Page({params}){return <ProductPages params={params} georgian/>;}
