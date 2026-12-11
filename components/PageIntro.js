import Photo from "@/components/Photo";

export default function PageIntro({ title, lead, photo }) {
  return (
    <section className="page-intro">
      {photo && <Photo slug={photo} className="page-intro-photo" sizes="100vw" priority alt="" />}
      <div className="container page-intro-text">
        <h1>{title}</h1>
        {lead && <p className="lead">{lead}</p>}
      </div>
    </section>
  );
}
