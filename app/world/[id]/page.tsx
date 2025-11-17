import { notFound } from "next/navigation";

export default async function SitePage({ params }: any) {
  const { id } = params;

  const res = await fetch(`http://localhost:3000/api/sites/${id}`, { cache: "no-store" });

  if (!res.ok) return notFound();

  const site = await res.json();

  return (
    <div style={{ padding: "20px" }}>
      <h1>{site.title}</h1>
      <img src={site.image_url} style={{ width: "500px", borderRadius: "10px" }} />
      <p>{site.description}</p>
      <h3>Visit Info</h3>
      <p>{site.visit_info}</p>
    </div>
  );
}
