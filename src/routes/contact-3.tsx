import { useSyncExternalStore, useEffect, useRef, useState } from "react";
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestHeader, getResponseHeader, setResponseHeader } from "@tanstack/react-start/server";
import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/contact-3.css?raw";
import "../styles/import-repairs.css";
export const Route = createFileRoute("/contact-3")({
  loader: () => ({ importedPhoneProfile: importedRequestPhone() }),
  head: ({ loaderData }) => ({ meta: [{ title: "Contact | R & J Group Ltd" }, { name: "description", content: "Contact R & J Group Ltd to discuss web development, mobile applications and IT consultancy." }, { property: "og:title", content: "Contact | R & J Group Ltd" }, { property: "og:description", content: "Contact R & J Group Ltd to discuss web development, mobile applications and IT consultancy." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }, ...(loaderData?.importedPhoneProfile ? [{ name: "viewport", content: "width=320, user-scalable=yes" }] : [])] }),
  staticData: { importedDocument: { html: { "data-import-profile": "desktop", "lang": "en" }, body: { "data-import-profile": "desktop", "style": { "--scrollbar-width": "15px" } as import("react").CSSProperties }, mobile: { html: { "data-import-profile": "mobile", "lang": "en" }, body: { "className": "device-mobile-optimized", "data-import-profile": "mobile", "data-site-import-popup-incomplete": "wix-container-budget" }, viewport: "width=320, user-scalable=yes" } } },
  component: Index,
});

function Index() {
  const initialPhoneProfile = Route.useLoaderData().importedPhoneProfile;
  const phone = useSyncExternalStore(subscribeImportedViewport, importedPhoneViewport, () => initialPhoneProfile);
  return (
    <>
      <style>{capturedCSS}</style>
      {phone ? <MobilePage /> : <DesktopPage />}
    </>
  );
}

const importedRequestPhone = createIsomorphicFn()
 .server(() => {
  setResponseHeader("Cache-Control", "private, no-store");
  const vary = getResponseHeader("Vary");
  if (vary !== "*") setResponseHeader("Vary", Array.from(new Set((vary || "").split(",").map(value => value.trim()).filter(Boolean).concat(["Sec-CH-UA-Mobile", "User-Agent"]))).join(", "));
  const hint = getRequestHeader("sec-ch-ua-mobile");
  if (hint === "?1") return true;
  if (hint === "?0") return false;
  return /Android.*Mobile|iPhone|iPod|Windows Phone/i.test(getRequestHeader("user-agent") || "");
 })
 .client(importedPhoneViewport);

function importedPhoneViewport() {
 const hints = (navigator as Navigator & { userAgentData?: { mobile?: boolean } }).userAgentData;
 const device = hints?.mobile ?? /Android.*Mobile|iPhone|iPod|Windows Phone/i.test(navigator.userAgent);
 const viewport = window.visualViewport;
 return device || (viewport ? viewport.width * viewport.scale : innerWidth) < 768;
}
function subscribeImportedViewport(change: () => void) {
 window.addEventListener("resize", change);
 window.visualViewport?.addEventListener("resize", change);
 return () => { window.removeEventListener("resize", change); window.visualViewport?.removeEventListener("resize", change); };
}


function DesktopPage() {
  return (
    <>
      <div id="SITE_CONTAINER">
        <div id="main_MF">
          <div className="qe3oTb ignore-focus" id="SCROLL_TO_TOP" role="region" tabIndex={-1} aria-label="top of page">
            <span className="TvbeET">top of page</span>
          </div>
          <button className="BqYkvS has-custom-focus" id="SKIP_TO_CONTENT_BTN" tabIndex={0} onClick={() => { document.getElementById("PAGES_CONTAINER")?.focus(); document.getElementById("PAGES_CONTAINER")?.scrollIntoView(); }}>Skip to Main Content</button>
          <div id="BACKGROUND_GROUP">
            <div id="BACKGROUND_GROUP_TRANSITION_GROUP">
              <div className="_7xVID" id="pageBackground_ljns1">
                <div className="QG9w8P" id="bgLayers_pageBackground_ljns1">
                  <div className="LNYVZi ayCf9D" />
                  <div className="ROWgFb" id="bgMedia_pageBackground_ljns1" />
                </div>
              </div>
            </div>
          </div>
          <div id="site-root">
            <div className="mesh-layout" id="masterPage">
              <header className="HQtdHX" id="SITE_HEADER" tabIndex={-1}>
                <div className="CNHfeA" />
                <div className="ZgDNL8">
                  <div className="_c_gnD" />
                  <div className="G6vvJF">
                    <div data-mesh-id="SITE_HEADERinlineContent" className="">
                      <div data-mesh-id="SITE_HEADERinlineContent-gridContainer">
                        <div className="wH18kY" id="comp-maa9gn5s">
                          <div data-mesh-id="comp-maa9gn5sinlineContent" className="">
                            <div data-mesh-id="comp-maa9gn5sinlineContent-gridContainer">
                              <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma8u6uy5" data-motion-enter="done">
                                <h2 className="font_2 wixui-rich-text__text" style={{ fontSize: "30px", lineHeight: "normal" }}>
                                  <a className="wixui-rich-text__text" href="/" target="_self">
                                    <span className="color_41 wixui-rich-text__text">
                                      <span className="wixui-rich-text__text" style={{ fontWeight: "bold" }}>
                                        <span className="wixui-rich-text__text" style={{ fontFamily: "\"lucida sans unicode\", \"lucida grande\", sans-serif" }}>
                                          <span className="wixui-rich-text__text" style={{ letterSpacing: "0.01em" }}>
                                            <span className="wixui-rich-text__text" style={{ fontSize: "30px" }}>R &amp; J</span>
                                          </span>
                                        </span>
                                      </span>
                                    </span>
                                  </a>
                                </h2>
                              </div>
                              <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma9p0qpl" data-motion-enter="done">
                                <h2 className="font_2 wixui-rich-text__text" style={{ fontSize: "21px", lineHeight: "normal" }}>
                                  <a className="wixui-rich-text__text" href="/" target="_self">
                                    <span className="color_41 wixui-rich-text__text">
                                      <span className="wixui-rich-text__text" style={{ fontSize: "21px" }}>
                                        <span className="wixui-rich-text__text" style={{ fontWeight: "bold" }}>
                                          <span className="wixui-rich-text__text" style={{ fontFamily: "\"lucida sans unicode\", \"lucida grande\", sans-serif" }}>
                                            <span className="wixui-rich-text__text" style={{ letterSpacing: "0.01em" }}>GROUP</span>
                                          </span>
                                        </span>
                                      </span>
                                    </span>
                                  </a>
                                </h2>
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="I9v6Rw wZrAIE" id="comp-ma8pltf7" data-motion-enter="done">
                          <nav className="StylableHorizontalMenu3372578893__root style-maavkss7__root" aria-label="Site">
                            <ul className="StylableHorizontalMenu3372578893__menu">
                              <li className="itemDepth02233374943__itemWrapper" aria-current="false">
                                <div className="itemShared2352141355__rootContainer">
                                  <a className="itemDepth02233374943__root StylableHorizontalMenu3372578893__menuItem itemShared2352141355__menuItem" href="/" tabIndex={0} target="_self">
                                    <div className="itemDepth02233374943__container">
                                      <span className="itemDepth02233374943__label">Home page</span>
                                    </div>
                                  </a>
                                </div>
                              </li>
                              <li className="itemDepth02233374943__itemWrapper" aria-current="false">
                                <div className="itemShared2352141355__rootContainer">
                                  <a className="itemDepth02233374943__root StylableHorizontalMenu3372578893__menuItem itemShared2352141355__menuItem" href="/services" tabIndex={0} target="_self">
                                    <div className="itemDepth02233374943__container">
                                      <span className="itemDepth02233374943__label">About us</span>
                                    </div>
                                  </a>
                                </div>
                              </li>
                              <li className="itemDepth02233374943__itemWrapper" aria-current="true">
                                <div className="itemShared2352141355__rootContainer">
                                  <a className="itemDepth02233374943__root itemDepth02233374943--isCurrentPage StylableHorizontalMenu3372578893__menuItem itemShared2352141355__menuItem" href="#" tabIndex={0} target="_self">
                                    <div className="itemDepth02233374943__container">
                                      <span className="itemDepth02233374943__label">Contact</span>
                                    </div>
                                  </a>
                                </div>
                              </li>
                            </ul>
                          </nav>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </header>
              <div id="pinnedMiddleRight">
                <div className="QED8q1" id="comp-ma8qdw3g-pinned-layer">
                  <div className="w4DepW" id="comp-ma8qdw3g" data-motion-enter="done">
                    <ul className="tN_ggS" aria-label="Social Bar">
                      <li className="re13Ik" id="dataItem-ma8qdw641-comp-ma8qdw3g">
                        <a className="twXk19" aria-label="Instagram" href="https://www.instagram.com/rnjgroupltd/" rel="noreferrer noopener" target="_blank">
                          <img className="ZK9snE sFiSiq object-cover" sizes="44px" srcSet="/site-assets/49ec8bde1619bb23.avif 1x, /site-assets/e2c6211dc398140f.avif 2x" id="img_0_comp-ma8qdw3g" src="/site-assets/49ec8bde1619bb23.avif" alt="Instagram" width="44" height="44" />
                        </a>
                      </li>
                      <li className="re13Ik" id="dataItem-ma8qdw6g-comp-ma8qdw3g">
                        <a className="twXk19" aria-label="Facebook" href="https://www.facebook.com/profile.php?id=61576081106846" rel="noreferrer noopener" target="_blank">
                          <img className="ZK9snE sFiSiq object-cover" sizes="44px" srcSet="/site-assets/f5ca56443e467f01.avif 1x, /site-assets/adc0336420e9a4dd.avif 2x" id="img_1_comp-ma8qdw3g" src="/site-assets/f5ca56443e467f01.avif" alt="Facebook" width="44" height="44" />
                        </a>
                      </li>
                      <li className="re13Ik" id="dataItem-ma8qdw6j2-comp-ma8qdw3g">
                        <a className="twXk19" aria-label="LinkedIn" href="https://uk.linkedin.com/in/rajithaedirisinghe" rel="noreferrer noopener" target="_blank">
                          <img className="ZK9snE sFiSiq object-cover" sizes="44px" srcSet="/site-assets/65648979af61c249.avif 1x, /site-assets/e465dda24b660669.avif 2x" id="img_2_comp-ma8qdw3g" src="/site-assets/65648979af61c249.avif" alt="LinkedIn" width="44" height="44" />
                        </a>
                      </li>
                      <li className="re13Ik" id="dataItem-ma8qdw6k2-comp-ma8qdw3g">
                        <a className="twXk19" aria-label="TikTok" href="https://www.tiktok.com/@rnjgroupltd?lang=en-GB" rel="noreferrer noopener" target="_blank">
                          <img className="ZK9snE sFiSiq object-cover" sizes="44px" srcSet="/site-assets/b3fcdcd36d58e173.avif 1x, /site-assets/d7dd886f87aceafd.avif 2x" id="img_3_comp-ma8qdw3g" src="/site-assets/b3fcdcd36d58e173.avif" alt="TikTok" width="44" height="44" />
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <main id="PAGES_CONTAINER" tabIndex={-1}>
                <div className="Y3K28_" id="SITE_PAGES">
                  <div className="uvik8H" id="SITE_PAGES_TRANSITION_GROUP">
                    <div className="i0StQr theme-vars" id="ljns1">
                      <div className="pTvOx2" />
                      <div className="JJb9Mt">
                        <div className="wH18kY" id="Containerljns1">
                          <div data-mesh-id="Containerljns1inlineContent" className="">
                            <div data-mesh-id="Containerljns1inlineContent-gridContainer">
                              <section className="Le88gL" id="comp-ma8u3a8n" tabIndex={-1}>
                                <div className="QG9w8P" id="bgLayers_comp-ma8u3a8n">
                                  <div className="LNYVZi ayCf9D" />
                                  <div className="ROWgFb" id="bgMedia_comp-ma8u3a8n" />
                                </div>
                                <div data-mesh-id="comp-ma8u3a8ninlineContent" className="">
                                  <div data-mesh-id="comp-ma8u3a8ninlineContent-gridContainer">
                                    <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma8u3a9e" data-motion-enter="done">
                                      <p className="font_6 wixui-rich-text__text" style={{ fontSize: "20px", textAlign: "center", lineHeight: "normal" }}>
                                        <span className="wixui-rich-text__text" style={{ letterSpacing: "normal" }}>
                                          <span className="wixui-rich-text__text" style={{ fontSize: "20px" }}>Let's Connect</span>
                                        </span>
                                      </p>
                                    </div>
                                    <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma8u3a9n" data-motion-enter="done">
                                      <h1 className="font_0 wixui-rich-text__text" style={{ fontSize: "56px", lineHeight: "normal", textAlign: "center" }}>
                                        <span className="wixui-rich-text__text" style={{ letterSpacing: "normal" }}>
                                          <span className="wixui-rich-text__text" style={{ fontSize: "56px" }}>Contact us</span>
                                        </span>
                                      </h1>
                                    </div>
                                  </div>
                                </div>
                              </section>
                              <section className="Le88gL" id="comp-ma8u3a9q" tabIndex={-1}>
                                <div className="QG9w8P" id="bgLayers_comp-ma8u3a9q">
                                  <div className="LNYVZi ayCf9D" />
                                  <div className="ROWgFb" id="bgMedia_comp-ma8u3a9q" />
                                </div>
                                <div data-mesh-id="comp-ma8u3a9qinlineContent" className="">
                                  <div data-mesh-id="comp-ma8u3a9qinlineContent-gridContainer">
                                    <section className="CeUMmm" style={{ "--motion-comp-height": "464px", "--motion-comp-half-height": "232px" } as CSSProperties} id="comp-ma8u3a9s1">
                                      <div className="ktMZav" id="bgLayers_comp-ma8u3a9s1" data-motion-part="BG_LAYER comp-ma8u3a9s1">
                                        <div className="V9k0ll etGVsi" />
                                        <div className="etSQ9j" id="bgMedia_comp-ma8u3a9s1" data-motion-part="BG_MEDIA comp-ma8u3a9s1" />
                                      </div>
                                      <div className="Ak0vpt">
                                        <div className="FDI5TK" id="comp-ma8u3aa1">
                                          <div className="QG9w8P" id="bgLayers_comp-ma8u3aa1">
                                            <div className="LNYVZi ayCf9D" />
                                            <div className="ROWgFb" id="bgMedia_comp-ma8u3aa1" />
                                          </div>
                                          <div data-mesh-id="comp-ma8u3aa1inlineContent" className="">
                                            <div data-mesh-id="comp-ma8u3aa1inlineContent-gridContainer">
                                              <div id="comp-ma8u3aaq1">
                                                <div className="iL7Pq5 gx51wo">
                                                  <svg preserveAspectRatio="xMidYMid meet" viewBox="38.999 39 122.001 122" height="200" width="200" xmlns="http://www.w3.org/2000/svg" data-type="color" role="presentation" aria-hidden="true" aria-label="">
                                                    <defs />
                                                    <g>
                                                      <path d="M66.248 47.383c2.234 0 4.783.813 6.746 3.742 5.289 7.88 10.39 15.304 13.215 20.359.956 1.715 1.884 6.569-1.238 10.083-2.696 3.029-5.074 3.772-6.511 5.984-.985 1.524-2.11 4.931-.259 8.848 2.213 4.678 4.913 8.52 10.838 14.54 6.018 5.917 9.859 8.615 14.546 10.829 1.53.722 2.984.99 4.276.99 2.019 0 3.647-.651 4.573-1.249 2.213-1.434 2.958-3.812 5.989-6.507 1.827-1.621 4.014-2.15 5.935-2.15 1.779 0 3.33.454 4.152.916 5.057 2.82 12.484 7.919 20.372 13.203 5.532 3.707 3.515 9.499 2.736 11.32-.783 1.821-4.788 7.847-13.4 12.352-2.37 1.239-5.497 1.974-9.288 1.974-11.935 0-30.424-7.304-52.356-29.225-28.895-28.88-32.402-51.787-27.261-61.607 4.506-8.61 10.536-12.613 12.36-13.392.854-.368 2.589-1.01 4.575-1.01zm0-8.383c-3.278 0-6.106.923-7.9 1.699C54.8 42.211 47.294 47.555 41.88 57.9c-6.765 12.922-3.295 39.381 28.762 71.419C98.22 156.883 118.998 161 128.929 161c5.024 0 9.457-.987 13.175-2.93 10.331-5.404 15.687-12.899 17.222-16.475 3.579-8.37 1.312-16.839-5.772-21.589-1.216-.813-2.421-1.623-3.606-2.42-6.566-4.414-12.769-8.585-17.35-11.141-2.239-1.252-5.244-1.975-8.238-1.977-4.382 0-8.36 1.473-11.504 4.264-2.088 1.855-3.389 3.574-4.34 4.827-.196.259-.44.582-.628.813h-.027c-.197 0-.43-.062-.694-.187-3.482-1.644-6.597-3.675-12.199-9.178-5.508-5.6-7.54-8.714-9.185-12.193-.152-.321-.191-.558-.189-.718.231-.188.557-.433.817-.63 1.255-.95 2.973-2.249 4.826-4.33 5.306-5.974 5.143-14.623 2.3-19.731-2.579-4.614-6.782-10.857-11.234-17.465-.772-1.148-1.557-2.312-2.346-3.487C76.736 41.648 71.866 39 66.248 39z" fill="#2F54DD" data-color="1" />
                                                    </g>
                                                  </svg>
                                                </div>
                                              </div>
                                              <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma8u3aat1">
                                                <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>
                                                  <span className="wixui-rich-text__text" style={{ fontSize: "16px" }}>+44 7471003066</span>
                                                </p>
                                              </div>
                                              <div id="comp-ma8u3aal1">
                                                <div className="iL7Pq5 gx51wo">
                                                  <svg preserveAspectRatio="xMidYMid meet" viewBox="35 56 130 88" height="200" width="200" xmlns="http://www.w3.org/2000/svg" data-type="color" role="presentation" aria-hidden="true" aria-label="">
                                                    <defs />
                                                    <g>
                                                      <path d="M35 56v88h130V56H35zm64.879 58.87L49.15 64.499h101.455L99.879 114.87zM72.191 99.311l-28.755 30.025V70.757l28.755 28.554zm6.009 5.967l21.679 21.525 21.677-21.525 28.93 30.224H49.254L78.2 105.278zm49.364-5.967l29-28.796v59.092l-29-30.296z" fill="#2F54DD" data-color="1" />
                                                    </g>
                                                  </svg>
                                                </div>
                                              </div>
                                              <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma8u3aao1">
                                                <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>
                                                  <a className="wixui-rich-text__text">
                                                    <span className="wixui-rich-text__text" style={{ fontSize: "16px" }}>rjgroup22@gmail.com</span>
                                                  </a>
                                                </p>
                                              </div>
                                              <div className="w4DepW" id="comp-ma8u3aax1">
                                                <ul className="tN_ggS" aria-label="Social Bar">
                                                  <li className="re13Ik" id="dataItem-maaa430r-comp-ma8u3aax1">
                                                    <a className="twXk19" aria-label="TikTok" href="https://www.tiktok.com/@rnjgroupltd?lang=en-GB" rel="noreferrer noopener" target="_blank">
                                                      <img className="ZK9snE sFiSiq object-cover" sizes="59px" srcSet="/site-assets/f821dd39fdc9ac31.avif 1x, /site-assets/4669872a58076ca8.avif 2x" id="img_0_comp-ma8u3aax1" src="/site-assets/f821dd39fdc9ac31.avif" alt="TikTok" width="59" height="59" />
                                                    </a>
                                                  </li>
                                                  <li className="re13Ik" id="dataItem-ma8u3acv1-comp-ma8u3aax1">
                                                    <a className="twXk19" aria-label="Facebook" href="https://www.facebook.com/profile.php?id=61576081106846" rel="noreferrer noopener" target="_blank">
                                                      <img className="ZK9snE sFiSiq object-cover" sizes="59px" srcSet="/site-assets/b45a179df42cec44.avif 1x, /site-assets/975ba61b2b494fe7.avif 2x" id="img_1_comp-ma8u3aax1" src="/site-assets/b45a179df42cec44.avif" alt="Facebook" width="59" height="59" />
                                                    </a>
                                                  </li>
                                                  <li className="re13Ik" id="dataItem-ma8u3acv5-comp-ma8u3aax1">
                                                    <a className="twXk19" aria-label="LinkedIn" href="https://uk.linkedin.com/in/rajithaedirisinghe" rel="noreferrer noopener" target="_blank">
                                                      <img className="ZK9snE sFiSiq object-cover" sizes="59px" srcSet="/site-assets/8611da46958e08b6.avif 1x, /site-assets/06aa131dafc204b0.avif 2x" id="img_2_comp-ma8u3aax1" src="/site-assets/8611da46958e08b6.avif" alt="LinkedIn" width="59" height="59" />
                                                    </a>
                                                  </li>
                                                  <li className="re13Ik" id="dataItem-ma8u3acw-comp-ma8u3aax1">
                                                    <a className="twXk19" aria-label="Instagram" href="https://www.instagram.com/rnjgroupltd/" rel="noreferrer noopener" target="_blank">
                                                      <img className="ZK9snE sFiSiq object-cover" sizes="59px" srcSet="/site-assets/5c0e57af03dbcda5.avif 1x, /site-assets/287924734377d6ef.avif 2x" id="img_3_comp-ma8u3aax1" src="/site-assets/5c0e57af03dbcda5.avif" alt="Instagram" width="59" height="59" />
                                                    </a>
                                                  </li>
                                                </ul>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="FDI5TK" id="comp-ma8u3ab6">
                                          <div className="QG9w8P" id="bgLayers_comp-ma8u3ab6">
                                            <div className="LNYVZi ayCf9D" />
                                            <div className="ROWgFb" id="bgMedia_comp-ma8u3ab6" />
                                          </div>
                                          <div data-mesh-id="comp-ma8u3ab6inlineContent" className="">
                                            <div data-mesh-id="comp-ma8u3ab6inlineContent-gridContainer">
                                              <div id="comp-ma8u3ab72">
                                                <div data-mesh-id="comp-ma8u3ab72inlineContent" className="">
                                                  <div data-mesh-id="comp-ma8u3ab72inlineContent-gridContainer">
                                                    <form className="AYCJGp" id="comp-ma8u3aba" onSubmit={event => { event.preventDefault(); window.alert("Message delivery is not connected yet. Please contact us by phone or email."); }}>
                                                      <div data-mesh-id="comp-ma8u3abainlineContent" className="">
                                                        <div data-mesh-id="comp-ma8u3abainlineContent-gridContainer">
                                                          <div className="Q1MQrw pZqgsf" id="comp-ma8u3abe1">
                                                            <label className="QyrExM" htmlFor="input_comp-ma8u3abe1">First Name</label>
                                                            <div className="nuFEsg">
                                                              <input className="nbaJII has-custom-focus" name="first-name" id="input_comp-ma8u3abe1" type="text" placeholder="" aria-invalid="false" maxLength={100} autoComplete="off" aria-required="false" defaultValue="" />
                                                            </div>
                                                          </div>
                                                          <div className="Q1MQrw pZqgsf" id="comp-ma8u3abl1">
                                                            <label className="QyrExM" htmlFor="input_comp-ma8u3abl1">Last Name</label>
                                                            <div className="nuFEsg">
                                                              <input className="nbaJII has-custom-focus" name="last-name" id="input_comp-ma8u3abl1" type="text" placeholder="" aria-invalid="false" maxLength={100} autoComplete="off" aria-required="false" defaultValue="" />
                                                            </div>
                                                          </div>
                                                          <div className="Q1MQrw pZqgsf TqroEf" id="comp-ma8u3abn">
                                                            <label className="QyrExM" htmlFor="input_comp-ma8u3abn">Email</label>
                                                            <div className="nuFEsg">
                                                              <input className="nbaJII has-custom-focus" name="email" id="input_comp-ma8u3abn" type="email" placeholder="" required aria-invalid="false" pattern="^.+@.+\.[a-zA-Z]{2,63}$" maxLength={250} autoComplete="off" defaultValue="" />
                                                            </div>
                                                          </div>
                                                          <div className="fRbOAc bCYfl0" id="comp-ma8u3abp">
                                                            <label className="P3lL3X" htmlFor="textarea_comp-ma8u3abp">Message</label>
                                                            <textarea className="XXgBXC has-custom-focus [@media(max-width:767px)]:appearance-none [@media(max-width:767px)]:resize-none [@media(min-width:768px)]:appearance-none [@media(min-width:768px)]:resize-none" id="textarea_comp-ma8u3abp" placeholder="" aria-required="false" aria-invalid="false" />
                                                          </div>
                                                          <div className="mu5PoX" id="comp-ma8u3abv2" aria-disabled="false">
                                                            <button className="twJknM ZhVEJq" aria-disabled="false" aria-label="Send">
                                                              <span className="OR4Nv8">Send</span>
                                                            </button>
                                                          </div>
                                                          <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma8u3abz2">
                                                            <p className="font_5 wixui-rich-text__text" style={{ fontSize: "14px", lineHeight: "normal" }}>
                                                              <span className="wixui-rich-text__text" style={{ letterSpacing: "normal" }}>
                                                                <span className="wixui-rich-text__text" style={{ fontFamily: "avenir-lt-w01_35-light1475496, sans-serif" }}>
                                                                  <span className="wixui-rich-text__text" style={{ fontSize: "14px" }}>Thanks for submitting!</span>
                                                                </span>
                                                              </span>
                                                            </p>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </form>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </section>
                                  </div>
                                </div>
                              </section>
                              <section className="Le88gL" id="comp-ma8u3ac1" tabIndex={-1}>
                                <div className="QG9w8P" id="bgLayers_comp-ma8u3ac1">
                                  <div className="LNYVZi ayCf9D" />
                                  <div className="ROWgFb" id="bgMedia_comp-ma8u3ac1" />
                                </div>
                                <div data-mesh-id="comp-ma8u3ac1inlineContent" className="">
                                  <div data-mesh-id="comp-ma8u3ac1inlineContent-gridContainer">
                                    <div className="DDi8v8" id="comp-ma8u3ac3">
                                      <div data-ce="wix-iframe" data-src="">
                                        <div className="oD_vT7" id="mapContainer_comp-ma8u3ac3">
                                          <iframe sandbox="allow-scripts allow-same-origin allow-forms allow-presentation allow-popups" title="Google Maps" data-src="" width="100%" height="100%" frameBorder="0" allowFullScreen src={"https://static.parastorage.com/services/editor-elements-library/dist/thunderbolt/media/googleMap.f3347ff6.html?defaultLocation=0&showZoom=true&showStreetView=true&showMapType=true&language=en&region=GB&id=dataItem-kuwhaw4p&clientKey=AIzaSyCu6mU4lWgbxynxwy3yYJZcEZKO0QYnFu4&googleMapsScriptPath=%2Fservices%2Feditor-elements-library%2Fdist%2Fthunderbolt%2Fmedia%2Fgoogle-map.min.9a2bea98.js&origin=https%3A%2F%2Fwww.rjgroupltd.co.uk&hasFocus=true"} {...({ scrolling: "no" } as any)} />
                                        </div>
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </section>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </main>
              <footer className="MLzr0a" id="SITE_FOOTER" tabIndex={-1}>
                <div className="uZIV9d">
                  <div className="QG9w8P XzOkCb" id="bgLayers_SITE_FOOTER">
                    <div className="LNYVZi ayCf9D" />
                    <div className="ROWgFb" id="bgMedia_SITE_FOOTER" />
                  </div>
                  <div className="ncI7Xj" />
                </div>
                <div className="XKFSfx">
                  <div data-mesh-id="SITE_FOOTERinlineContent" className="">
                    <div data-mesh-id="SITE_FOOTERinlineContent-gridContainer">
                      <div id="comp-maa6zkhk">
                        <div className="iL7Pq5 gx51wo">
                          <svg preserveAspectRatio="xMidYMid meet" viewBox="31.5 49 137.001 102.001" height="200" width="200" xmlns="http://www.w3.org/2000/svg" data-type="color" role="presentation" aria-hidden="true" aria-label="">
                            <defs />
                            <g>
                              <path d="M146.346 119.896c-1.285-.253-2.562-.499-3.821-.744l-1.769-.344v13.64c0 5.595-4.586 10.146-10.224 10.146H69.468c-5.637 0-10.224-4.552-10.224-10.146v-13.64c-.577.111-1.148.223-1.737.338-1.269.246-2.556.496-3.856.751-.958.187-1.92.313-2.88.399v12.153c0 10.23 8.387 18.552 18.696 18.552h61.064c10.308 0 18.695-8.322 18.695-18.552v-12.153a28.189 28.189 0 0 1-2.88-.4z" fill="#2F54DD" data-color="1" />
                              <path d="M100.001 57.406c37.969.001 55.334 12.657 58.411 22.416 2.698 8.556 1.369 15.098.684 16.796-.614 1.523-2.671 5.781-7.478 5.781a9.155 9.155 0 0 1-1.759-.178c-8.655-1.694-16.886-3.211-22.064-4.67-1.753-.492-5.556-3.055-5.815-7.382-.221-3.732.854-5.771.344-8.15-.356-1.635-1.855-4.592-5.648-5.941-4.528-1.61-8.827-2.355-16.675-2.419-7.848.065-12.147.809-16.678 2.419-3.789 1.349-5.29 4.308-5.646 5.94-.511 2.379.565 4.417.345 8.151-.263 4.329-4.062 6.889-5.817 7.382-5.177 1.459-13.406 2.975-22.064 4.67a9.07 9.07 0 0 1-1.76.178c-4.803 0-6.864-4.258-7.48-5.78-.683-1.7-2.012-8.241.686-16.797 3.079-9.759 20.441-22.416 58.414-22.416zm0-8.406c-18.487 0-33.921 2.803-45.873 8.335-10.817 5.006-18.143 12.1-20.625 19.976-3.291 10.431-1.845 19.001-.472 22.421 2.806 6.941 8.541 11.074 15.349 11.074 1.114 0 2.257-.114 3.399-.336 1.304-.256 2.595-.507 3.869-.753 7.269-1.412 14.134-2.745 18.87-4.079 5.447-1.528 11.495-7.294 11.96-14.965.156-2.648-.125-4.653-.33-6.117l-.072-.523c.033-.012.069-.027.107-.04 3.293-1.171 6.616-1.863 13.818-1.926 7.201.063 10.522.756 13.818 1.928.038.013.073.027.104.04a44.97 44.97 0 0 1-.071.519c-.204 1.466-.486 3.475-.33 6.111.463 7.675 6.508 13.442 11.962 14.976 4.74 1.335 11.619 2.669 18.902 4.082 1.263.245 2.543.494 3.833.748a17.8 17.8 0 0 0 3.4.336c6.814 0 12.55-4.137 15.344-11.064 1.378-3.422 2.828-11.993-.465-22.431-2.485-7.875-9.808-14.969-20.626-19.976C133.92 51.805 118.487 49 100.001 49z" fill="#2F54DD" data-color="1" />
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-maa6zxm1">
                        <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}>
                          <span className="wixui-rich-text__text" style={{ color: "rgb(0, 0, 0)" }}>
                            <span className="wixui-rich-text__text" style={{ fontSize: "28px" }}>
                              <a className="wixui-rich-text__text" href="tel:+44 7471003066">+44 7471003066</a>
                            </span>
                          </span>
                        </h3>
                      </div>
                      <div id="comp-maa742xw">
                        <div className="iL7Pq5 gx51wo">
                          <svg preserveAspectRatio="none" viewBox="29.5 43 141 114" height="200" width="200" xmlns="http://www.w3.org/2000/svg" role="presentation" aria-hidden="true" aria-label="">
                            <g>
                              <path d="M170.494 60.131C170.429 50.674 162.699 43 153.2 43H46.8c-9.499 0-17.229 7.674-17.294 17.131-.001.028-.004.055-.004.082l-.002.037v79.5c0 9.512 7.761 17.25 17.3 17.25h106.4c9.539 0 17.3-7.738 17.3-17.25v-79.5l-.002-.037c0-.027-.003-.055-.004-.082zM46.8 51h106.4c4.458 0 8.191 3.138 9.09 7.309L100 101.749l-62.29-43.44C38.609 54.138 42.341 51 46.8 51zm106.4 98H46.8c-5.128 0-9.3-4.149-9.3-9.25V67.916l60.212 41.99a3.998 3.998 0 0 0 4.576 0l60.212-41.99v71.834c0 5.101-4.172 9.25-9.3 9.25z" />
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-maa74k90">
                        <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}>
                          <span className="wixui-rich-text__text" style={{ color: "rgb(0, 0, 0)" }}>
                            <span className="wixui-rich-text__text" style={{ fontSize: "28px" }}>
                              <a className="wixui-rich-text__text" href="tel:+44 7471003066">rjgroup22@gmail.com</a>
                            </span>
                          </span>
                        </h3>
                      </div>
                      <div className="I9v6Rw wZrAIE" id="comp-ma8pw75g" data-motion-enter="done">
                        <nav className="StylableHorizontalMenu3372578893__root style-mabjcy3a__root" aria-label="Site">
                          <ul className="StylableHorizontalMenu3372578893__menu">
                            <li className="itemDepth02233374943__itemWrapper" aria-current="false">
                              <div className="itemShared2352141355__rootContainer">
                                <a className="itemDepth02233374943__root StylableHorizontalMenu3372578893__menuItem itemShared2352141355__menuItem" href="/privacy-and-terms-of-service" tabIndex={0} target="_self">
                                  <div className="itemDepth02233374943__container">
                                    <span className="itemDepth02233374943__label">Privacy and Terms</span>
                                  </div>
                                </a>
                              </div>
                            </li>
                          </ul>
                        </nav>
                      </div>
                    </div>
                  </div>
                </div>
              </footer>
            </div>
          </div>
          <div className="qe3oTb ignore-focus" id="SCROLL_TO_BOTTOM" role="region" tabIndex={-1} aria-label="bottom of page">
            <span className="TvbeET">bottom of page</span>
          </div>
        </div>
      </div>
      <svg style={{ display: "none" }}>
        <defs id="dom-store-defs" />
      </svg>
    </>
  );
}



function MobilePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    menuRef.current?.querySelector<HTMLAnchorElement>("a")?.focus();
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setMenuOpen(false); toggleRef.current?.focus(); }
      if (event.key === "Tab") {
        const links = Array.from(menuRef.current?.querySelectorAll<HTMLAnchorElement>("a") ?? []);
        const first = links[0]; const last = links.at(-1);
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); toggleRef.current?.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); toggleRef.current?.focus(); }
        else if (document.activeElement === toggleRef.current) { event.preventDefault(); (event.shiftKey ? last : first)?.focus(); }
      }
    };
    document.addEventListener("keydown", handleKey);
    return () => { document.body.style.overflow = previousOverflow; document.removeEventListener("keydown", handleKey); };
  }, [menuOpen]);
  return (
    <>
      <div id="SITE_CONTAINER">
        <div id="main_MF">
          <div className="qe3oTb ignore-focus" id="SCROLL_TO_TOP" role="region" tabIndex={-1} aria-label="top of page">
            <span className="TvbeET">top of page</span>
          </div>
          <button className="BqYkvS has-custom-focus" id="SKIP_TO_CONTENT_BTN" tabIndex={0} onClick={() => { document.getElementById("PAGES_CONTAINER")?.focus(); document.getElementById("PAGES_CONTAINER")?.scrollIntoView(); }}>Skip to Main Content</button>
          <div id="BACKGROUND_GROUP">
            <div className="_7xVID" id="pageBackground_ljns1">
              <div className="QG9w8P" id="bgLayers_pageBackground_ljns1">
                <div className="LNYVZi ayCf9D" />
                <div className="ROWgFb" id="bgMedia_pageBackground_ljns1" />
              </div>
            </div>
          </div>
          <div id="site-root">
            <div className="mesh-layout" id="masterPage">
              <header className="HQtdHX" id="SITE_HEADER" tabIndex={-1}>
                <div className="CNHfeA" />
                <div className="ZgDNL8">
                  <div className="_c_gnD" />
                  <div className="G6vvJF">
                    <div data-mesh-id="SITE_HEADERinlineContent" className="">
                      <div data-mesh-id="SITE_HEADERinlineContent-gridContainer">
                        <div ref={toggleRef} className={menuOpen ? "qJB7LV d0L2ow" : "qJB7LV"} id="MENU_AS_CONTAINER_TOGGLE" role="button" aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="MENU_AS_CONTAINER" tabIndex={0} onClick={() => setMenuOpen(open => !open)} onKeyDown={event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); setMenuOpen(open => !open); } }}>
                          <div className="vlJDcR">
                            <div className={menuOpen ? "pp3XSB sqDofR" : "pp3XSB"}>
                              <span className="Z_qSkN bYgNSB" />
                              <span className="Z_qSkN hczDnO" />
                              <span className="Z_qSkN VmRHI1" />
                            </div>
                          </div>
                        </div>
                        <div className="wH18kY" id="comp-maa9gn5s">
                          <div data-mesh-id="comp-maa9gn5sinlineContent" className="">
                            <div data-mesh-id="comp-maa9gn5sinlineContent-gridContainer">
                              <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma8u6uy5" data-motion-enter="done">
                                <h2 className="font_2 wixui-rich-text__text" style={{ fontSize: "27px", lineHeight: "normal" }}>
                                  <a className="wixui-rich-text__text" href="/" target="_self">
                                    <span className="color_41 wixui-rich-text__text">
                                      <span className="wixui-rich-text__text" style={{ fontWeight: "bold" }}>
                                        <span className="wixui-rich-text__text" style={{ fontFamily: "lucida sans unicode,lucida grande,sans-serif" }}>
                                          <span className="wixui-rich-text__text" style={{ letterSpacing: "0.01em" }}>
                                            <span className="wixui-rich-text__text" style={{ fontSize: "27px" }}>R &amp; J</span>
                                          </span>
                                        </span>
                                      </span>
                                    </span>
                                  </a>
                                </h2>
                              </div>
                              <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma9p0qpl" data-motion-enter="done">
                                <h2 className="font_2 wixui-rich-text__text" style={{ fontSize: "21px", lineHeight: "normal" }}>
                                  <a className="wixui-rich-text__text" href="/" target="_self">
                                    <span className="color_41 wixui-rich-text__text">
                                      <span className="wixui-rich-text__text" style={{ fontSize: "21px" }}>
                                        <span className="wixui-rich-text__text" style={{ fontWeight: "bold" }}>
                                          <span className="wixui-rich-text__text" style={{ fontFamily: "lucida sans unicode,lucida grande,sans-serif" }}>
                                            <span className="wixui-rich-text__text" style={{ letterSpacing: "0.01em" }}>GROUP</span>
                                          </span>
                                        </span>
                                      </span>
                                    </span>
                                  </a>
                                </h2>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div ref={menuRef} className="Uym66v nQIUtw PV8CZu" id="MENU_AS_CONTAINER" role="dialog" aria-label="Navigation menu" aria-modal="true" tabIndex={-1} data-undisplayed={menuOpen ? "false" : "true"} onClick={event => { if ((event.target as HTMLElement).closest("a")) setMenuOpen(false); }}>
                        <div className="bKMmNw XiExOX" id="overlay-MENU_AS_CONTAINER" onClick={() => { setMenuOpen(false); toggleRef.current?.focus(); }} />
                        <div className="ontAlD" id="container-MENU_AS_CONTAINER">
                          <div className="QG9w8P" id="bgLayers_MENU_AS_CONTAINER">
                            <div className="LNYVZi ayCf9D" />
                            <div className="ROWgFb" id="bgMedia_MENU_AS_CONTAINER" />
                          </div>
                          <div className="fgXcGP u1yVmb" id="inlineContentParent-MENU_AS_CONTAINER">
                            <div data-mesh-id="MENU_AS_CONTAINERinlineContent" className="">
                              <div data-mesh-id="MENU_AS_CONTAINERinlineContent-gridContainer">
                                <nav className="BZjmPL" id="MENU_AS_CONTAINER_EXPANDABLE_MENU" aria-label="Site">
                                  <ul className="OXEw4D">
                                    <li className="FWN1UT GrMktH WIf5uD">
                                      <div className="keDKhi">
                                        <span className="j945c8">
                                          <a className="G7GdaI" href="/" target="_self">Home page</a>
                                        </span>
                                      </div>
                                    </li>
                                    <li className="FWN1UT GrMktH WIf5uD">
                                      <div className="keDKhi">
                                        <span className="j945c8">
                                          <a className="G7GdaI" href="/services" target="_self">About us</a>
                                        </span>
                                      </div>
                                    </li>
                                    <li className="FWN1UT GrMktH WIf5uD jqR3kU" aria-current="page">
                                      <div className="keDKhi">
                                        <span className="j945c8">
                                          <a className="G7GdaI" href="#" target="_self">Contact</a>
                                        </span>
                                      </div>
                                    </li>
                                    <li className="FWN1UT GrMktH WIf5uD">
                                      <div className="keDKhi">
                                        <span className="j945c8">
                                          <a className="G7GdaI" href="/privacy-and-terms-of-service" target="_self">Privacy and Terms</a>
                                        </span>
                                      </div>
                                    </li>
                                  </ul>
                                </nav>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </header>
              <main id="PAGES_CONTAINER" tabIndex={-1}>
                <div className="Y3K28_" id="SITE_PAGES">
                  <div className="i0StQr theme-vars" id="ljns1">
                    <div className="pTvOx2" />
                    <div className="JJb9Mt">
                      <div className="wH18kY" id="Containerljns1">
                        <div data-mesh-id="Containerljns1inlineContent" className="">
                          <div data-mesh-id="Containerljns1inlineContent-gridContainer">
                            <section className="Le88gL" id="comp-ma8u3a8n" tabIndex={-1}>
                              <div className="QG9w8P" id="bgLayers_comp-ma8u3a8n">
                                <div className="LNYVZi ayCf9D" />
                                <div className="ROWgFb" id="bgMedia_comp-ma8u3a8n" />
                              </div>
                              <div data-mesh-id="comp-ma8u3a8ninlineContent" className="">
                                <div data-mesh-id="comp-ma8u3a8ninlineContent-gridContainer">
                                  <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma8u3a9e" data-motion-enter="done">
                                    <p className="font_6 wixui-rich-text__text" style={{ fontSize: "18px", textAlign: "center", lineHeight: "normal" }}>
                                      <span className="wixui-rich-text__text" style={{ letterSpacing: "normal" }}>
                                        <span className="wixui-rich-text__text" style={{ fontSize: "18px" }}>Let's Connect</span>
                                      </span>
                                    </p>
                                  </div>
                                  <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma8u3a9n" data-motion-enter="done">
                                    <h1 className="font_0 wixui-rich-text__text" style={{ fontSize: "30px", lineHeight: "normal", textAlign: "center" }}>
                                      <span className="wixui-rich-text__text" style={{ letterSpacing: "normal" }}>
                                        <span className="wixui-rich-text__text" style={{ fontSize: "30px" }}>Contact us</span>
                                      </span>
                                    </h1>
                                  </div>
                                </div>
                              </div>
                            </section>
                            <section className="Le88gL" id="comp-ma8u3a9q" tabIndex={-1}>
                              <div className="QG9w8P" id="bgLayers_comp-ma8u3a9q">
                                <div className="LNYVZi ayCf9D" />
                                <div className="ROWgFb" id="bgMedia_comp-ma8u3a9q" />
                              </div>
                              <div data-mesh-id="comp-ma8u3a9qinlineContent" className="">
                                <div data-mesh-id="comp-ma8u3a9qinlineContent-gridContainer">
                                  <section className="CeUMmm" id="comp-ma8u3a9s1">
                                    <div className="ktMZav" id="bgLayers_comp-ma8u3a9s1" data-motion-part="BG_LAYER comp-ma8u3a9s1">
                                      <div className="V9k0ll etGVsi" />
                                      <div className="etSQ9j" id="bgMedia_comp-ma8u3a9s1" data-motion-part="BG_MEDIA comp-ma8u3a9s1" />
                                    </div>
                                    <div className="Ak0vpt">
                                      <div className="FDI5TK" id="comp-ma8u3aa1">
                                        <div className="QG9w8P" id="bgLayers_comp-ma8u3aa1">
                                          <div className="LNYVZi ayCf9D" />
                                          <div className="ROWgFb" id="bgMedia_comp-ma8u3aa1" />
                                        </div>
                                        <div data-mesh-id="comp-ma8u3aa1inlineContent" className="">
                                          <div data-mesh-id="comp-ma8u3aa1inlineContent-gridContainer">
                                            <div id="comp-ma8u3aaq1">
                                              <div className="iL7Pq5 gx51wo">
                                                <svg preserveAspectRatio="xMidYMid meet" viewBox="38.999 39 122.001 122" height="200" width="200" xmlns="http://www.w3.org/2000/svg" data-type="color" role="presentation" aria-hidden="true" aria-label="">
                                                  <defs />
                                                  <g>
                                                    <path d="M66.248 47.383c2.234 0 4.783.813 6.746 3.742 5.289 7.88 10.39 15.304 13.215 20.359.956 1.715 1.884 6.569-1.238 10.083-2.696 3.029-5.074 3.772-6.511 5.984-.985 1.524-2.11 4.931-.259 8.848 2.213 4.678 4.913 8.52 10.838 14.54 6.018 5.917 9.859 8.615 14.546 10.829 1.53.722 2.984.99 4.276.99 2.019 0 3.647-.651 4.573-1.249 2.213-1.434 2.958-3.812 5.989-6.507 1.827-1.621 4.014-2.15 5.935-2.15 1.779 0 3.33.454 4.152.916 5.057 2.82 12.484 7.919 20.372 13.203 5.532 3.707 3.515 9.499 2.736 11.32-.783 1.821-4.788 7.847-13.4 12.352-2.37 1.239-5.497 1.974-9.288 1.974-11.935 0-30.424-7.304-52.356-29.225-28.895-28.88-32.402-51.787-27.261-61.607 4.506-8.61 10.536-12.613 12.36-13.392.854-.368 2.589-1.01 4.575-1.01zm0-8.383c-3.278 0-6.106.923-7.9 1.699C54.8 42.211 47.294 47.555 41.88 57.9c-6.765 12.922-3.295 39.381 28.762 71.419C98.22 156.883 118.998 161 128.929 161c5.024 0 9.457-.987 13.175-2.93 10.331-5.404 15.687-12.899 17.222-16.475 3.579-8.37 1.312-16.839-5.772-21.589-1.216-.813-2.421-1.623-3.606-2.42-6.566-4.414-12.769-8.585-17.35-11.141-2.239-1.252-5.244-1.975-8.238-1.977-4.382 0-8.36 1.473-11.504 4.264-2.088 1.855-3.389 3.574-4.34 4.827-.196.259-.44.582-.628.813h-.027c-.197 0-.43-.062-.694-.187-3.482-1.644-6.597-3.675-12.199-9.178-5.508-5.6-7.54-8.714-9.185-12.193-.152-.321-.191-.558-.189-.718.231-.188.557-.433.817-.63 1.255-.95 2.973-2.249 4.826-4.33 5.306-5.974 5.143-14.623 2.3-19.731-2.579-4.614-6.782-10.857-11.234-17.465-.772-1.148-1.557-2.312-2.346-3.487C76.736 41.648 71.866 39 66.248 39z" fill="#2F54DD" data-color="1" />
                                                  </g>
                                                </svg>
                                              </div>
                                            </div>
                                            <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma8u3aat1">
                                              <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>
                                                <span className="wixui-rich-text__text" style={{ fontSize: "16px" }}>
                                                  <a className="wixui-rich-text__text" href="tel:+44 7471003066">+44 7471003066</a>
                                                </span>
                                              </p>
                                            </div>
                                            <div id="comp-ma8u3aal1">
                                              <div className="iL7Pq5 gx51wo">
                                                <svg preserveAspectRatio="xMidYMid meet" viewBox="35 56 130 88" height="200" width="200" xmlns="http://www.w3.org/2000/svg" data-type="color" role="presentation" aria-hidden="true" aria-label="">
                                                  <defs />
                                                  <g>
                                                    <path d="M35 56v88h130V56H35zm64.879 58.87L49.15 64.499h101.455L99.879 114.87zM72.191 99.311l-28.755 30.025V70.757l28.755 28.554zm6.009 5.967l21.679 21.525 21.677-21.525 28.93 30.224H49.254L78.2 105.278zm49.364-5.967l29-28.796v59.092l-29-30.296z" fill="#2F54DD" data-color="1" />
                                                  </g>
                                                </svg>
                                              </div>
                                            </div>
                                            <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma8u3aao1">
                                              <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>
                                                <a className="wixui-rich-text__text">
                                                  <span className="wixui-rich-text__text" style={{ fontSize: "16px" }}>rjgroup22@gmail.com</span>
                                                </a>
                                              </p>
                                            </div>
                                            <div className="w4DepW" id="comp-ma8u3aax1">
                                              <ul className="tN_ggS" aria-label="Social Bar">
                                                <li className="re13Ik" id="dataItem-maaa430r-comp-ma8u3aax1">
                                                  <a className="twXk19" aria-label="TikTok" href="https://www.tiktok.com/@rnjgroupltd?lang=en-GB" rel="noreferrer noopener" target="_blank">
                                                    <img className="ZK9snE sFiSiq object-cover" sizes="36px" srcSet="/site-assets/2275360f9bebe325.avif 1x, /site-assets/e946716bca25a372.avif 2x" id="img_0_comp-ma8u3aax1" src="/site-assets/2275360f9bebe325.avif" alt="TikTok" width="36" height="36" />
                                                  </a>
                                                </li>
                                                <li className="re13Ik" id="dataItem-ma8u3acv1-comp-ma8u3aax1">
                                                  <a className="twXk19" aria-label="Facebook" href="https://www.facebook.com/profile.php?id=61576081106846" rel="noreferrer noopener" target="_blank">
                                                    <img className="ZK9snE sFiSiq object-cover" sizes="36px" srcSet="/site-assets/2e76d64fcc770a97.avif 1x, /site-assets/910671a0bb9a36e9.avif 2x" id="img_1_comp-ma8u3aax1" src="/site-assets/2e76d64fcc770a97.avif" alt="Facebook" width="36" height="36" />
                                                  </a>
                                                </li>
                                                <li className="re13Ik" id="dataItem-ma8u3acv5-comp-ma8u3aax1">
                                                  <a className="twXk19" aria-label="LinkedIn" href="https://uk.linkedin.com/in/rajithaedirisinghe" rel="noreferrer noopener" target="_blank">
                                                    <img className="ZK9snE sFiSiq object-cover" sizes="36px" srcSet="/site-assets/3f8e9a7b75460859.avif 1x, /site-assets/934df9db6b347d5a.avif 2x" id="img_2_comp-ma8u3aax1" src="/site-assets/3f8e9a7b75460859.avif" alt="LinkedIn" width="36" height="36" />
                                                  </a>
                                                </li>
                                                <li className="re13Ik" id="dataItem-ma8u3acw-comp-ma8u3aax1">
                                                  <a className="twXk19" aria-label="Instagram" href="https://www.instagram.com/rnjgroupltd/" rel="noreferrer noopener" target="_blank">
                                                    <img className="ZK9snE sFiSiq object-cover" sizes="36px" srcSet="/site-assets/cbf68f10ef5430a8.avif 1x, /site-assets/09cc5bd6e02b8a19.avif 2x" id="img_3_comp-ma8u3aax1" src="/site-assets/cbf68f10ef5430a8.avif" alt="Instagram" width="36" height="36" />
                                                  </a>
                                                </li>
                                              </ul>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                      <div className="FDI5TK" id="comp-ma8u3ab6">
                                        <div className="QG9w8P" id="bgLayers_comp-ma8u3ab6">
                                          <div className="LNYVZi ayCf9D" />
                                          <div className="ROWgFb" id="bgMedia_comp-ma8u3ab6" />
                                        </div>
                                        <div data-mesh-id="comp-ma8u3ab6inlineContent" className="">
                                          <div data-mesh-id="comp-ma8u3ab6inlineContent-gridContainer">
                                            <div id="comp-ma8u3ab72">
                                              <div data-mesh-id="comp-ma8u3ab72inlineContent" className="">
                                                <div data-mesh-id="comp-ma8u3ab72inlineContent-gridContainer">
                                                  <form className="AYCJGp" id="comp-ma8u3aba" onSubmit={event => { event.preventDefault(); window.alert("Message delivery is not connected yet. Please contact us by phone or email."); }}>
                                                    <div data-mesh-id="comp-ma8u3abainlineContent" className="">
                                                      <div data-mesh-id="comp-ma8u3abainlineContent-gridContainer">
                                                        <div className="Q1MQrw pZqgsf" id="comp-ma8u3abe1">
                                                          <label className="QyrExM" htmlFor="input_comp-ma8u3abe1">First Name</label>
                                                          <div className="nuFEsg">
                                                            <input className="nbaJII has-custom-focus" name="first-name" id="input_comp-ma8u3abe1" type="text" placeholder="" aria-invalid="false" maxLength={100} autoComplete="off" aria-required="false" defaultValue="" />
                                                          </div>
                                                        </div>
                                                        <div className="Q1MQrw pZqgsf" id="comp-ma8u3abl1">
                                                          <label className="QyrExM" htmlFor="input_comp-ma8u3abl1">Last Name</label>
                                                          <div className="nuFEsg">
                                                            <input className="nbaJII has-custom-focus" name="last-name" id="input_comp-ma8u3abl1" type="text" placeholder="" aria-invalid="false" maxLength={100} autoComplete="off" aria-required="false" defaultValue="" />
                                                          </div>
                                                        </div>
                                                        <div className="Q1MQrw pZqgsf TqroEf" id="comp-ma8u3abn">
                                                          <label className="QyrExM" htmlFor="input_comp-ma8u3abn">Email</label>
                                                          <div className="nuFEsg">
                                                            <input className="nbaJII has-custom-focus" name="email" id="input_comp-ma8u3abn" type="email" placeholder="" required aria-invalid="false" pattern="^.+@.+\.[a-zA-Z]{2,63}$" maxLength={250} autoComplete="off" defaultValue="" />
                                                          </div>
                                                        </div>
                                                        <div className="fRbOAc bCYfl0" id="comp-ma8u3abp">
                                                          <label className="P3lL3X" htmlFor="textarea_comp-ma8u3abp">Message</label>
                                                          <textarea className="XXgBXC has-custom-focus [@media(max-width:767px)]:appearance-none [@media(max-width:767px)]:resize-none [@media(min-width:768px)]:appearance-none [@media(min-width:768px)]:resize-none" id="textarea_comp-ma8u3abp" placeholder="" aria-required="false" aria-invalid="false" />
                                                        </div>
                                                        <div className="mu5PoX" id="comp-ma8u3abv2" aria-disabled="false">
                                                          <button className="twJknM ZhVEJq" aria-disabled="false" aria-label="Send">
                                                            <span className="OR4Nv8">Send</span>
                                                          </button>
                                                        </div>
                                                        <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma8u3abz2">
                                                          <p className="font_5 wixui-rich-text__text" style={{ fontSize: "14px", lineHeight: "normal" }}>
                                                            <span className="wixui-rich-text__text" style={{ letterSpacing: "normal" }}>
                                                              <span className="wixui-rich-text__text" style={{ fontFamily: "avenir-lt-w01_35-light1475496,sans-serif" }}>
                                                                <span className="wixui-rich-text__text" style={{ fontSize: "14px" }}>Thanks for submitting!</span>
                                                              </span>
                                                            </span>
                                                          </p>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </form>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </section>
                                </div>
                              </div>
                            </section>
                            <section className="Le88gL" id="comp-ma8u3ac1" tabIndex={-1}>
                              <div className="QG9w8P" id="bgLayers_comp-ma8u3ac1">
                                <div className="LNYVZi ayCf9D" />
                                <div className="ROWgFb" id="bgMedia_comp-ma8u3ac1" />
                              </div>
                              <div data-mesh-id="comp-ma8u3ac1inlineContent" className="">
                                <div data-mesh-id="comp-ma8u3ac1inlineContent-gridContainer">
                                  <div className="DDi8v8" id="comp-ma8u3ac3">
                                    <div data-ce="wix-iframe" data-src="">
                                      <div className="oD_vT7" id="mapContainer_comp-ma8u3ac3">
                                        <iframe sandbox="allow-scripts allow-same-origin allow-forms allow-presentation allow-popups" title="Google Maps" data-src="" width="100%" height="100%" frameBorder="0" allowFullScreen src={"https://static.parastorage.com/services/editor-elements-library/dist/thunderbolt/media/googleMap.f3347ff6.html?defaultLocation=0&showZoom=true&showStreetView=true&showMapType=true&language=en&region=GB&id=dataItem-kuwhaw4p&clientKey=AIzaSyCu6mU4lWgbxynxwy3yYJZcEZKO0QYnFu4&googleMapsScriptPath=%2Fservices%2Feditor-elements-library%2Fdist%2Fthunderbolt%2Fmedia%2Fgoogle-map.min.9a2bea98.js&origin=https%3A%2F%2Fwww.rjgroupltd.co.uk&hasFocus=true"} {...({ scrolling: "no" } as any)} />
                                      </div>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </section>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </main>
              <footer className="MLzr0a" id="SITE_FOOTER" tabIndex={-1}>
                <div className="uZIV9d">
                  <div className="QG9w8P XzOkCb" id="bgLayers_SITE_FOOTER">
                    <div className="LNYVZi ayCf9D" />
                    <div className="ROWgFb" id="bgMedia_SITE_FOOTER" />
                  </div>
                  <div className="ncI7Xj" />
                </div>
                <div className="XKFSfx">
                  <div data-mesh-id="SITE_FOOTERinlineContent" className="">
                    <div data-mesh-id="SITE_FOOTERinlineContent-gridContainer">
                      <div id="comp-maa6zkhk">
                        <div className="iL7Pq5 gx51wo">
                          <svg preserveAspectRatio="xMidYMid meet" viewBox="31.5 49 137.001 102.001" height="200" width="200" xmlns="http://www.w3.org/2000/svg" data-type="color" role="presentation" aria-hidden="true" aria-label="">
                            <defs />
                            <g>
                              <path d="M146.346 119.896c-1.285-.253-2.562-.499-3.821-.744l-1.769-.344v13.64c0 5.595-4.586 10.146-10.224 10.146H69.468c-5.637 0-10.224-4.552-10.224-10.146v-13.64c-.577.111-1.148.223-1.737.338-1.269.246-2.556.496-3.856.751-.958.187-1.92.313-2.88.399v12.153c0 10.23 8.387 18.552 18.696 18.552h61.064c10.308 0 18.695-8.322 18.695-18.552v-12.153a28.189 28.189 0 0 1-2.88-.4z" fill="#2F54DD" data-color="1" />
                              <path d="M100.001 57.406c37.969.001 55.334 12.657 58.411 22.416 2.698 8.556 1.369 15.098.684 16.796-.614 1.523-2.671 5.781-7.478 5.781a9.155 9.155 0 0 1-1.759-.178c-8.655-1.694-16.886-3.211-22.064-4.67-1.753-.492-5.556-3.055-5.815-7.382-.221-3.732.854-5.771.344-8.15-.356-1.635-1.855-4.592-5.648-5.941-4.528-1.61-8.827-2.355-16.675-2.419-7.848.065-12.147.809-16.678 2.419-3.789 1.349-5.29 4.308-5.646 5.94-.511 2.379.565 4.417.345 8.151-.263 4.329-4.062 6.889-5.817 7.382-5.177 1.459-13.406 2.975-22.064 4.67a9.07 9.07 0 0 1-1.76.178c-4.803 0-6.864-4.258-7.48-5.78-.683-1.7-2.012-8.241.686-16.797 3.079-9.759 20.441-22.416 58.414-22.416zm0-8.406c-18.487 0-33.921 2.803-45.873 8.335-10.817 5.006-18.143 12.1-20.625 19.976-3.291 10.431-1.845 19.001-.472 22.421 2.806 6.941 8.541 11.074 15.349 11.074 1.114 0 2.257-.114 3.399-.336 1.304-.256 2.595-.507 3.869-.753 7.269-1.412 14.134-2.745 18.87-4.079 5.447-1.528 11.495-7.294 11.96-14.965.156-2.648-.125-4.653-.33-6.117l-.072-.523c.033-.012.069-.027.107-.04 3.293-1.171 6.616-1.863 13.818-1.926 7.201.063 10.522.756 13.818 1.928.038.013.073.027.104.04a44.97 44.97 0 0 1-.071.519c-.204 1.466-.486 3.475-.33 6.111.463 7.675 6.508 13.442 11.962 14.976 4.74 1.335 11.619 2.669 18.902 4.082 1.263.245 2.543.494 3.833.748a17.8 17.8 0 0 0 3.4.336c6.814 0 12.55-4.137 15.344-11.064 1.378-3.422 2.828-11.993-.465-22.431-2.485-7.875-9.808-14.969-20.626-19.976C133.92 51.805 118.487 49 100.001 49z" fill="#2F54DD" data-color="1" />
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-maa6zxm1">
                        <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "22px" }}>
                          <span className="wixui-rich-text__text" style={{ color: "#000000" }}>
                            <span className="wixui-rich-text__text" style={{ fontSize: "22px" }}>
                              <a className="wixui-rich-text__text" href="tel:+44 7471003066">+44 7471003066</a>
                            </span>
                          </span>
                        </h3>
                      </div>
                      <div id="comp-maa742xw">
                        <div className="iL7Pq5 gx51wo">
                          <svg preserveAspectRatio="none" viewBox="29.5 43 141 114" height="200" width="200" xmlns="http://www.w3.org/2000/svg" role="presentation" aria-hidden="true" aria-label="">
                            <g>
                              <path d="M170.494 60.131C170.429 50.674 162.699 43 153.2 43H46.8c-9.499 0-17.229 7.674-17.294 17.131-.001.028-.004.055-.004.082l-.002.037v79.5c0 9.512 7.761 17.25 17.3 17.25h106.4c9.539 0 17.3-7.738 17.3-17.25v-79.5l-.002-.037c0-.027-.003-.055-.004-.082zM46.8 51h106.4c4.458 0 8.191 3.138 9.09 7.309L100 101.749l-62.29-43.44C38.609 54.138 42.341 51 46.8 51zm106.4 98H46.8c-5.128 0-9.3-4.149-9.3-9.25V67.916l60.212 41.99a3.998 3.998 0 0 0 4.576 0l60.212-41.99v71.834c0 5.101-4.172 9.25-9.3 9.25z" />
                            </g>
                          </svg>
                        </div>
                      </div>
                      <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-maa74k90">
                        <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "20px" }}>
                          <span className="wixui-rich-text__text" style={{ color: "#000000" }}>
                            <span className="wixui-rich-text__text" style={{ fontSize: "20px" }}>
                              <a className="wixui-rich-text__text" href="tel:+44 7471003066">rjgroup22@gmail.com</a>
                            </span>
                          </span>
                        </h3>
                      </div>
                    </div>
                  </div>
                </div>
              </footer>
              <div className="PzP3Ka" id="BACK_TO_TOP_BUTTON">
                <div className="XdXNO7">
                  <svg preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg" viewBox="20 20 160 160" height="100%" width="100%" data-type="color" role="presentation" aria-hidden="true" aria-label="">
                    <defs />
                    <g fillRule="evenodd">
                      <path fillRule="nonzero" fill="#FFFFFF" d="M180 100c0 44.183-35.817 80-80 80s-80-35.817-80-80 35.817-80 80-80 80 35.817 80 80z" data-color="1" />
                      <path fill="#566FB8" d="M63.412 114L60 109.649 100.034 78 140 109.652 136.584 114l-36.55-28.3L63.412 114z" data-color="2" />
                      <path fillRule="nonzero" fill="#6D8FF1" d="M100 24c-41.974 0-76 34.026-76 76s34.026 76 76 76 76-34.026 76-76-34.026-76-76-76zm0-4c44.183 0 80 35.817 80 80s-35.817 80-80 80-80-35.817-80-80 35.817-80 80-80z" data-color="3" />
                    </g>
                  </svg>
                </div>
              </div>
            </div>
          </div>
          <div className="qe3oTb ignore-focus" id="SCROLL_TO_BOTTOM" role="region" tabIndex={-1} aria-label="bottom of page">
            <span className="TvbeET">bottom of page</span>
          </div>
        </div>
      </div>
      <svg style={{ display: "none" }}>
        <defs id="dom-store-defs" />
      </svg>
    </>
  );
}

