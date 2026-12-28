import StandaloneMarketing,{standaloneMetadata} from './StandaloneMarketing';
export async function generateMetadata({params}){
 const {locale}=await params;
 return standaloneMetadata(locale,'https://crewglobe.com');
}
export default function Page({params}){return <StandaloneMarketing params={params} origin="https://crewglobe.com"/>;}
