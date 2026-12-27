import { redirect } from 'next/navigation';

export default async function WorkspaceAlias({ params }) {
  const { locale } = await params;
  redirect(`/${locale}/products/setu-workspace`);
}
