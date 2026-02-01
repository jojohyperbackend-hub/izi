"use client";

import ProfilePage from "./profile/page";
import AkademikPage from "./akademik/page";
import ProjectPage from "./project/page";
import ContactPage from "./contact/page";
import FunFactPage from "./funfact/page";
import OrganisasiPage from "./organisasi/page";
import ExperiencePage from "./experience/page";
import TechStackPage from "./techstack/page";
import SertifikatPage from "./sertifikat/page";

export default function HomePage() {
  return (
    <main className="flex flex-col gap-24 px-6 sm:px-12 lg:px-24 pt-24">
      {/* Profile Section */}
      <section id="profile">
        <ProfilePage />
      </section>

      {/* Akademik Section */}
      <section id="akademik">
        <AkademikPage />
      </section>

      {/* Projects Section */}
      <section id="projects">
        <ProjectPage />
      </section>

      {/* Fun Fact Section */}
      <section id="funfact">
        <FunFactPage />
      </section>

      {/* Organisasi Section */}
      <section id="organisasi">
        <OrganisasiPage />
      </section>

      {/* Experience Section */}
      <section id="experience">
        <ExperiencePage />
      </section>

      {/* Tech Stack Section */}
      <section id="techstack">
        <TechStackPage />
      </section>

      {/* Sertifikat Section */}
      <section id="sertifikat">
        <SertifikatPage />
      </section>

      {/* Contact Section */}
      <section id="contact">
        <ContactPage />
      </section>
    </main>
  );
}
