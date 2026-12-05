import { ProcessSteps } from "@/components/ProcessSteps/ProcessSteps";
import { getExtensionsPage } from "@/sanity/content";
import type { ExtensionPageContent } from "@/sanity/types";
import s from "./ExtensionDemo.module.css";

type Props = {
  demo: NonNullable<ExtensionPageContent["demo"]>;
  docsUrl?: string;
};

/**
 * See it in action (05-extension-detail section 4): #FAFAFA, demo video, then
 * "Set up in 3 steps" timeline + setup guide link. No real video yet = no placeholder:
 * the steps become the section (build note: never ship an empty video box).
 */
export async function ExtensionDemo({ demo, docsUrl }: Props) {
  const { detail } = await getExtensionsPage();
  const video = demo.videoUrl;

  return (
    <section className="section section--alt" aria-labelledby="demo-heading">
      <div className={`container ${s.inner}`}>
        {video ? (
          <>
            <div className={s.head}>
              <h2 id="demo-heading">{demo.heading}</h2>
              <p className={s.lead}>{demo.text}</p>
            </div>
            <video className={s.video} src={video} controls preload="none" />
            <h3 className={s.label}>{demo.stepsHeading}</h3>
          </>
        ) : (
          <h2 id="demo-heading" className="section-head">
            {demo.stepsHeading}
          </h2>
        )}
        <div className={s.steps}>
          <ProcessSteps steps={demo.steps} />
        </div>
        {docsUrl && (
          <a href={docsUrl} className={s.link} target="_blank" rel="noopener noreferrer">
            {detail.guideLabel}
          </a>
        )}
      </div>
    </section>
  );
}
