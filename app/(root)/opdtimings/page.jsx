import OpdBoard from "../../(components)/OpdBoard";

async function getOpd() {
  const hospitalId = 3;
  const res = await fetch(
    `https://accf-api.cancercareinstituteguwahati.org/api/hospitals/${hospitalId}/opd`,
    { next: { revalidate: 60 } } // refresh at most once a minute
  );
  if (!res.ok) throw new Error("Failed to load OPD timings");
  return res.json();
}

export default async function Page({ params }) {
  const data = await getOpd(params.hospitalId);
  return <OpdBoard data={data} />;
}