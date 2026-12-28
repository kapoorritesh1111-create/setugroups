import {redirect} from 'next/navigation';
export default async function WorkAlias({params}){
 const {locale}=await params;
 redirect(`/${locale}/products/setu-workspace`);
}
