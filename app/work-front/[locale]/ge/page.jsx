import StandaloneMarketing,{standaloneMetadata} from '../StandaloneMarketing';
// Static host-specific origins: never derive canonical URLs from inbound Host headers.
export async function generateMetadata({params}){
 const {locale}=await params;
 return standaloneMetadata(locale,'https://crewglobe.ge');
}
export default function Page({params}){return <StandaloneMarketing params={params} origin="https://crewglobe.ge"/>;}
