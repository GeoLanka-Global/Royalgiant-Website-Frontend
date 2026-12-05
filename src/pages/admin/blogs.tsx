import { ContentEditor, ResourceList } from "./_shared";

export function Blogs() {
  return <ResourceList kind="blogs" />;
}

export function BlogEditor() {
  return <ContentEditor kind="blogs" />;
}
