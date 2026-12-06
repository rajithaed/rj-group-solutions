import { useSyncExternalStore, useEffect, useRef, useState } from "react";
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestHeader, getResponseHeader, setResponseHeader } from "@tanstack/react-start/server";
import type { CSSProperties } from "react";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/index.css?raw";
import "../styles/import-repairs.css";
export const Route = createFileRoute("/")({
  loader: () => ({ importedPhoneProfile: importedRequestPhone() }),
  head: ({ loaderData }) => ({ meta: [{ title: "Home page | R & J Group Ltd" }, { name: "description", content: "R & J Group Ltd provides bespoke web development, mobile applications and IT consultancy for businesses." }, { property: "og:title", content: "Home page | R & J Group Ltd" }, { property: "og:description", content: "R & J Group Ltd provides bespoke web development, mobile applications and IT consultancy for businesses." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }, ...(loaderData?.importedPhoneProfile ? [{ name: "viewport", content: "width=320, user-scalable=yes" }] : [])] }),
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
              <div className="_7xVID" id="pageBackground_tuckg">
                <div className="QG9w8P" id="bgLayers_pageBackground_tuckg">
                  <div className="LNYVZi ayCf9D" />
                  <div className="ROWgFb" id="bgMedia_pageBackground_tuckg" />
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
                              <li className="itemDepth02233374943__itemWrapper" aria-current="true">
                                <div className="itemShared2352141355__rootContainer">
                                  <a className="itemDepth02233374943__root itemDepth02233374943--isCurrentPage StylableHorizontalMenu3372578893__menuItem itemShared2352141355__menuItem" href="/" tabIndex={0} target="_self">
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
                              <li className="itemDepth02233374943__itemWrapper" aria-current="false">
                                <div className="itemShared2352141355__rootContainer">
                                  <a className="itemDepth02233374943__root StylableHorizontalMenu3372578893__menuItem itemShared2352141355__menuItem" href="/contact-3" tabIndex={0} target="_self">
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
                    <div className="i0StQr theme-vars" id="tuckg">
                      <div className="pTvOx2" />
                      <div className="JJb9Mt">
                        <div className="wH18kY" id="Containertuckg">
                          <div data-mesh-id="ContainertuckginlineContent" className="">
                            <div data-mesh-id="ContainertuckginlineContent-gridContainer">
                              <section className="Le88gL" id="comp-m98abjpx" tabIndex={-1}>
                                <div className="QG9w8P" id="bgLayers_comp-m98abjpx">
                                  <div className="LNYVZi ayCf9D" />
                                  <div className="ROWgFb" id="bgMedia_comp-m98abjpx" />
                                </div>
                                <div data-mesh-id="comp-m98abjpxinlineContent" className="">
                                  <div data-mesh-id="comp-m98abjpxinlineContent-gridContainer">
                                    <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma9pahdi" data-motion-enter="done">
                                      <h1 className="font_0 wixui-rich-text__text" style={{ fontSize: "60px" }}>Creating long term online solutions for your business</h1>
                                    </div>
                                    <div id="comp-ma9pc5vw">
                                      <a className="StylableButton2545352419__root StylableButton2545352419__forcedColorsBackground stButton3__root StylableButton2545352419__link" aria-label="Services" href="/#anchor1" target="_self">
                                        <span className="StylableButton2545352419__container">
                                          <span className="StylableButton2545352419__label">Services</span>
                                          <span className="StylableButton2545352419__icon" aria-hidden="true">
                                            <span>
                                              <svg data-bbox="13.05 2.55 33.878 54.8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60">
                                                <g>
                                                  <path d="M46.5 28.9L20.6 3c-.6-.6-1.6-.6-2.2 0l-4.8 4.8c-.6.6-.6 1.6 0 2.2l19.8 20-19.9 19.9c-.6.6-.6 1.6 0 2.2l4.8 4.8c.6.6 1.6.6 2.2 0l21-21 4.8-4.8c.8-.6.8-1.6.2-2.2z" />
                                                </g>
                                              </svg>
                                            </span>
                                          </span>
                                        </span>
                                      </a>
                                    </div>
                                    <div className="W4V2qg" id="comp-ma9pfpke" title="d74afb_9405711d676f4c359ff846ce3e976909~mv2.png" data-motion-enter="done">
                                      <div className="apPOZK">
                                        <img className="gRkIq0 sFiSiq object-cover" fetchPriority="high" sizes="600px" srcSet="/site-assets/ed070484fdef4707.avif 1x, /site-assets/8ba6c6cbba5177d4.avif 2x" id="img_comp-ma9pfpke" src="/site-assets/ed070484fdef4707.avif" alt="image.png" width="600" height="385" />
                                      </div>
                                    </div>
                                    <section className="CeUMmm" id="comp-ma9pihnf">
                                      <div className="ktMZav tMGFK1" id="bgLayers_comp-ma9pihnf">
                                        <div className="V9k0ll etGVsi" />
                                        <div className="etSQ9j" id="bgMedia_comp-ma9pihnf" />
                                      </div>
                                      <div className="Ak0vpt">
                                        <div className="FDI5TK" id="comp-ma9piho3">
                                          <div className="QG9w8P bxC6yg" id="bgLayers_comp-ma9piho3">
                                            <div className="LNYVZi ayCf9D" />
                                            <div className="ROWgFb" id="bgMedia_comp-ma9piho3" />
                                          </div>
                                          <div data-mesh-id="comp-ma9piho3inlineContent" className="">
                                            <div data-mesh-id="comp-ma9piho3inlineContent-gridContainer">
                                              <div id="comp-ma9pp0qp">
                                                <div className="iL7Pq5 gx51wo">
                                                  <svg preserveAspectRatio="xMidYMid meet" data-bbox="21.5 47.5 157 105" xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="21.5 47.5 157 105" data-type="color" role="presentation" aria-hidden="true" aria-label="">
                                                    <defs />
                                                    <g>
                                                      <path d="M178.5 132.443h-10.25V78.702h-44.924V68.401H178.5v64.042z" fill="#08F3D2" data-color="1" />
                                                      <path fill="#0B174C" d="M123.514 72.608V47.5H21.5v64.674h14.183l16.88 15.218v-15.218h19.546v25.109h70.951V152.5l16.881-15.217h14.182V72.608h-50.609zm-72.446 38.064v13.354l-14.813-13.354h-13.26v-61.67h99.024v23.606h-49.91v2.836h-38.83v1.502h38.83v13.612h-38.83v1.502h38.83v6.168h-38.83v1.502h38.83v10.941H51.068zm121.56 25.109h-13.26l-14.814 13.354v-13.354h-70.95v-61.67h99.024v61.67z" data-color="2" />
                                                      <path fill="#0B174C" d="M82.944 108.209l4.081.96c.042.01.076.039.096.088a.137.137 0 0 1-.009.123l-2.188 3.556a1.874 1.874 0 0 0 .268 2.311l3.884 3.904a1.849 1.849 0 0 0 2.3.271l3.592-2.228a.138.138 0 0 1 .129-.006.132.132 0 0 1 .081.094l.943 4.047a1.861 1.861 0 0 0 1.822 1.448l5.508-.015a1.863 1.863 0 0 0 1.809-1.439l.98-4.121c.01-.041.04-.076.11-.106a.136.136 0 0 1 .121.009l3.524 2.18a1.853 1.853 0 0 0 2.296-.271l3.908-3.927a1.875 1.875 0 0 0 .271-2.307l-2.197-3.592c-.023-.037-.026-.08 0-.146a.134.134 0 0 1 .093-.08l4.039-.972a1.87 1.87 0 0 0 1.432-1.817l.02-5.541a1.862 1.862 0 0 0-1.441-1.832l-4.079-.959c-.041-.01-.076-.04-.099-.096a.135.135 0 0 1 .009-.122l2.187-3.546a1.874 1.874 0 0 0-.266-2.314l-3.891-3.911a1.849 1.849 0 0 0-2.301-.268l-3.582 2.228a.136.136 0 0 1-.129.007.134.134 0 0 1-.081-.094l-.947-4.047a1.862 1.862 0 0 0-1.821-1.445l-5.509.015a1.865 1.865 0 0 0-1.808 1.436l-.984 4.114a.134.134 0 0 1-.079.093l-.036.015a.136.136 0 0 1-.121-.009l-3.518-2.173a1.85 1.85 0 0 0-2.294.273l-3.908 3.928a1.875 1.875 0 0 0-.269 2.308l2.194 3.581a.132.132 0 0 1 .012.115l-.015.036a.133.133 0 0 1-.092.081l-4.04.97c-.841.202-1.43.95-1.432 1.818l-.015 5.547c0 .876.592 1.629 1.442 1.828zm-.104-7.373a.545.545 0 0 1 .417-.53l4.04-.97c.458-.11.836-.438 1.009-.87l.014-.035c.172-.429.131-.92-.11-1.314l-2.194-3.581a.546.546 0 0 1 .079-.673l3.909-3.929a.54.54 0 0 1 .668-.078l3.516 2.173a1.47 1.47 0 0 0 1.357.089c.427-.179.747-.556.855-1.008l.984-4.113a.546.546 0 0 1 .528-.42l5.511-.015c.254 0 .472.173.53.421l.946 4.047c.108.462.435.844.882 1.025.427.172.917.131 1.31-.113l3.582-2.228a.547.547 0 0 1 .671.078l3.891 3.911c.18.18.211.458.077.675l-2.187 3.546a1.482 1.482 0 0 0-.101 1.346c.179.435.558.759 1.013.866l4.079.959a.542.542 0 0 1 .42.534l-.02 5.541a.546.546 0 0 1-.418.53l-4.039.972a1.471 1.471 0 0 0-1.018.894 1.47 1.47 0 0 0 .107 1.32l2.197 3.592a.549.549 0 0 1-.079.673l-3.907 3.927a.542.542 0 0 1-.671.08l-3.523-2.179a1.466 1.466 0 0 0-1.35-.093c-.43.179-.752.557-.86 1.011l-.98 4.121a.545.545 0 0 1-.527.42l-5.51.015a.54.54 0 0 1-.529-.422l-.943-4.048a1.466 1.466 0 0 0-2.191-.915l-3.592 2.227a.546.546 0 0 1-.671-.079l-3.886-3.906a.547.547 0 0 1-.078-.674l2.188-3.556c.246-.399.285-.897.117-1.3l-.015-.039a1.462 1.462 0 0 0-1.012-.864l-4.081-.96a.543.543 0 0 1-.42-.534l.015-5.547z" data-color="2" />
                                                      <path fill="#0B174C" d="M100.681 111.248c4.248 0 7.705-3.474 7.705-7.743 0-4.27-3.456-7.743-7.705-7.743-4.248 0-7.705 3.474-7.705 7.743s3.457 7.743 7.705 7.743zm0-14.159c3.52 0 6.384 2.878 6.384 6.415s-2.864 6.415-6.384 6.415c-3.52 0-6.384-2.878-6.384-6.415s2.864-6.415 6.384-6.415z" data-color="2" />
                                                      <path d="M165.252 92.018v1.502h-39.254v-1.502h39.254z" fill="#0B174C" data-color="2" />
                                                      <path d="M165.252 99.461v1.502h-10.24v-1.502h10.24z" fill="#0B174C" data-color="2" />
                                                      <path d="M146.82 99.461v1.502h-20.822v-1.502h20.822z" fill="#0B174C" data-color="2" />
                                                      <path d="M165.252 106.904v1.502h-39.254v-1.502h39.254z" fill="#0B174C" data-color="2" />
                                                      <path d="M165.252 114.347v1.502h-39.254v-1.502h39.254z" fill="#0B174C" data-color="2" />
                                                      <path d="M110.678 60.559v1.502H33.279v-1.502h77.399z" fill="#0B174C" data-color="2" />
                                                      <path d="M110.678 68.002v1.502H66.735v-1.502h43.943z" fill="#0B174C" data-color="2" />
                                                      <path d="M54.101 68.002v1.502H33.279v-1.502h20.822z" fill="#0B174C" data-color="2" />
                                                      <path d="M62.483 82.887v1.502H33.279v-1.502h29.204z" fill="#0B174C" data-color="2" />
                                                    </g>
                                                  </svg>
                                                </div>
                                              </div>
                                              <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma9pkffg">
                                                <h2 className="font_2 wixui-rich-text__text" style={{ fontSize: "40px" }}>Insights</h2>
                                              </div>
                                              <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma9q0xf0">
                                                <p className="font_2 wixui-rich-text__text" style={{ fontSize: "16px", lineHeight: "1.3em" }}>
                                                  <span className="color_39 wixui-rich-text__text">
                                                    <span className="wixui-rich-text__text" style={{ letterSpacing: "0.01em" }}>
                                                      <span className="wixui-rich-text__text" style={{ fontSize: "16px" }}>
                                                        <span className="wixui-rich-text__text" style={{ fontFamily: "helvetica-w01-roman, helvetica-w02-roman, helvetica-lt-w10-roman, sans-serif" }}>R &amp; J Group Ltd is a UK-based technology consultancy with a core focus on delivering bespoke Web Development solutions that power business growth and digital transformation.</span>
                                                      </span>
                                                    </span>
                                                  </span>
                                                </p>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="FDI5TK" id="comp-ma9pj4cm">
                                          <div className="QG9w8P bxC6yg" id="bgLayers_comp-ma9pj4cm">
                                            <div className="LNYVZi ayCf9D" />
                                            <div className="ROWgFb" id="bgMedia_comp-ma9pj4cm" />
                                          </div>
                                          <div data-mesh-id="comp-ma9pj4cminlineContent" className="">
                                            <div data-mesh-id="comp-ma9pj4cminlineContent-gridContainer">
                                              <div id="comp-ma9qfgpb">
                                                <div className="iL7Pq5 gx51wo">
                                                  <svg preserveAspectRatio="xMidYMid meet" data-bbox="36 54.501 128.002 90.998" xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="36 54.501 128.002 90.998" data-type="color" role="presentation" aria-hidden="true" aria-label="">
                                                    <defs />
                                                    <g>
                                                      <path fill="#08F3D2" d="M112.861 128.094H58.998C46.317 128.094 36 117.845 36 105.247a22.693 22.693 0 0 1 6.063-15.456 22.986 22.986 0 0 1 12.142-6.889c1.693-7.52 5.78-14.356 11.686-19.467a36.716 36.716 0 0 1 24.028-8.934c3.671 0 7.296.54 10.776 1.604L97.55 66.249a26.044 26.044 0 0 0-7.631-1.134c-12.764 0-23.785 9.443-25.634 21.965-.478 3.233-3.113 5.696-6.408 5.988-6.381.568-11.194 5.804-11.194 12.18 0 6.745 5.524 12.233 12.314 12.233h53.862v10.613z" data-color="1" />
                                                      <path fill="#0B174C" d="M114.841 126.323l5.435 1.263a.182.182 0 0 1 .128.116.176.176 0 0 1-.012.161l-2.913 4.681a2.445 2.445 0 0 0 .356 3.042l5.173 5.14a2.484 2.484 0 0 0 3.063.357l4.784-2.933a.187.187 0 0 1 .172-.008.177.177 0 0 1 .108.124l1.256 5.327a2.471 2.471 0 0 0 2.426 1.906l7.335-.02a2.474 2.474 0 0 0 2.409-1.894l1.305-5.425c.013-.055.053-.1.147-.139a.182.182 0 0 1 .161.012l4.693 2.869a2.49 2.49 0 0 0 3.058-.357l5.204-5.17a2.449 2.449 0 0 0 .361-3.037l-2.925-4.729c-.03-.048-.035-.106 0-.192a.181.181 0 0 1 .124-.106l5.379-1.28a2.467 2.467 0 0 0 1.907-2.391l.027-7.294a2.459 2.459 0 0 0-1.918-2.412l-5.432-1.263c-.055-.013-.101-.052-.132-.126a.18.18 0 0 1 .012-.161l2.912-4.668a2.445 2.445 0 0 0-.354-3.046l-5.182-5.148a2.486 2.486 0 0 0-3.064-.353l-4.77 2.933a.186.186 0 0 1-.171.01.177.177 0 0 1-.108-.124l-1.26-5.328a2.474 2.474 0 0 0-2.425-1.902l-7.337.02a2.478 2.478 0 0 0-2.408 1.891l-1.31 5.415a.176.176 0 0 1-.105.122l-.047.02a.182.182 0 0 1-.161-.012l-4.684-2.861a2.485 2.485 0 0 0-3.055.359l-5.205 5.17a2.446 2.446 0 0 0-.358 3.038l2.921 4.714a.174.174 0 0 1 .016.151l-.02.048a.18.18 0 0 1-.123.106l-5.38 1.277a2.462 2.462 0 0 0-1.906 2.393l-.02 7.302a2.452 2.452 0 0 0 1.913 2.412zm-.138-9.706a.718.718 0 0 1 .556-.697l5.38-1.277a1.932 1.932 0 0 0 1.343-1.146l.019-.047a1.92 1.92 0 0 0-.146-1.73l-2.922-4.714a.715.715 0 0 1 .105-.886l5.206-5.171a.724.724 0 0 1 .889-.103l4.683 2.86c.531.324 1.19.374 1.807.117a1.937 1.937 0 0 0 1.139-1.327l1.31-5.414a.723.723 0 0 1 .703-.552l7.339-.02c.338 0 .628.228.706.555l1.26 5.328a1.94 1.94 0 0 0 1.174 1.349 1.957 1.957 0 0 0 1.744-.149l4.77-2.933a.737.737 0 0 1 .894.102l5.182 5.148a.712.712 0 0 1 .103.888l-2.913 4.668a1.926 1.926 0 0 0-.134 1.771c.238.573.743.999 1.349 1.14l5.432 1.263a.718.718 0 0 1 .56.703l-.027 7.294a.72.72 0 0 1-.556.698l-5.379 1.28a1.956 1.956 0 0 0-1.356 1.176 1.916 1.916 0 0 0 .142 1.737l2.925 4.728a.715.715 0 0 1-.106.886l-5.204 5.169a.727.727 0 0 1-.893.105l-4.692-2.869a1.974 1.974 0 0 0-1.798-.122 1.934 1.934 0 0 0-1.145 1.331l-1.305 5.425a.721.721 0 0 1-.702.552l-7.337.02a.72.72 0 0 1-.705-.556l-1.256-5.328a1.937 1.937 0 0 0-1.176-1.351 1.945 1.945 0 0 0-1.742.147l-4.784 2.932a.733.733 0 0 1-.893-.103l-5.175-5.141a.712.712 0 0 1-.104-.887l2.913-4.681c.328-.526.38-1.181.156-1.711l-.02-.051a1.942 1.942 0 0 0-1.348-1.137l-5.435-1.263a.72.72 0 0 1-.56-.703l.024-7.303z" data-color="2" />
                                                      <path fill="#0B174C" d="M138.461 130.323c5.658 0 10.26-4.573 10.26-10.193 0-5.62-4.603-10.193-10.26-10.193-5.658 0-10.261 4.573-10.261 10.193.001 5.62 4.604 10.193 10.261 10.193zm0-18.638c4.687 0 8.501 3.789 8.501 8.445 0 4.656-3.814 8.445-8.501 8.445-4.688 0-8.501-3.788-8.501-8.445s3.814-8.445 8.501-8.445z" data-color="2" />
                                                      <path fill="#0B174C" d="M114.196 123.561H58.998c-10.165 0-18.435-8.216-18.435-18.314 0-9.545 7.209-17.385 16.769-18.237.463-.041.832-.376.897-.814 1.105-7.481 4.891-14.351 10.659-19.344a32.136 32.136 0 0 1 21.031-7.819c11.42 0 22.06 6.118 27.768 15.966a1.48 1.48 0 0 0 1.025.711c.43.077.868-.036 1.199-.309a13.3 13.3 0 0 1 8.452-3.032c7.296 0 13.231 5.896 13.231 13.144 0 .264-.008.526-.024.786a.6.6 0 0 0 .162.452.583.583 0 0 0 .426.182h3.282c10.165 0 18.435 8.216 18.435 18.314 0 3.231-.859 6.407-2.483 9.185l-1.347-.777a16.675 16.675 0 0 0 2.272-8.407c0-9.245-7.571-16.766-16.877-16.766h-3.282a2.129 2.129 0 0 1-1.56-.669 2.154 2.154 0 0 1-.583-1.607c.014-.229.021-.459.021-.691 0-6.394-5.236-11.596-11.673-11.596-2.72 0-5.368.95-7.456 2.674-.686.566-1.585.8-2.47.643a3.032 3.032 0 0 1-2.1-1.462c-5.431-9.37-15.554-15.19-26.418-15.19a30.572 30.572 0 0 0-20.007 7.438c-5.489 4.75-9.09 11.285-10.141 18.401-.17 1.15-1.115 2.026-2.299 2.132-8.751.779-15.35 7.956-15.35 16.695 0 9.245 7.571 16.766 16.877 16.766h55.198v1.545z" data-color="2" />
                                                    </g>
                                                  </svg>
                                                </div>
                                              </div>
                                              <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma9q9o5w">
                                                <h2 className="font_2 wixui-rich-text__text" style={{ fontSize: "40px" }}>Services</h2>
                                              </div>
                                              <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma9qgkhr">
                                                <p className="font_2 wixui-rich-text__text" style={{ fontSize: "16px", lineHeight: "1.3em" }}>
                                                  <span className="color_39 wixui-rich-text__text">
                                                    <span className="wixui-rich-text__text" style={{ letterSpacing: "0.01em" }}>
                                                      <span className="wixui-rich-text__text" style={{ fontSize: "16px" }}>
                                                        <span className="wixui-rich-text__text" style={{ fontFamily: "helvetica-w01-roman, helvetica-w02-roman, helvetica-lt-w10-roman, sans-serif" }}>We specialise in crafting high-performance websites and web applications tailored to meet the unique needs of each client—whether it's a sleek marketing site, a complex enterprise portal, or a fully custom web platform.</span>
                                                      </span>
                                                    </span>
                                                  </span>
                                                </p>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                        <div className="FDI5TK" id="comp-ma9pjiiq">
                                          <div className="QG9w8P" id="bgLayers_comp-ma9pjiiq">
                                            <div className="LNYVZi ayCf9D" />
                                            <div className="ROWgFb" id="bgMedia_comp-ma9pjiiq" />
                                          </div>
                                          <div data-mesh-id="comp-ma9pjiiqinlineContent" className="">
                                            <div data-mesh-id="comp-ma9pjiiqinlineContent-gridContainer">
                                              <div id="comp-ma9qdwna">
                                                <div className="iL7Pq5 gx51wo">
                                                  <svg preserveAspectRatio="xMidYMid meet" data-bbox="46 46 108 108" xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="46 46 108 108" data-type="color" role="presentation" aria-hidden="true" aria-label="">
                                                    <defs />
                                                    <g>
                                                      <path fill="#08F3D2" d="M103.227 154c-2.736 0-5.479-.619-8.001-1.872l-22.138-10.997a3.073 3.073 0 0 0-3.005.162l-14.691 9.384-5.712-9.011 14.691-9.384a13.74 13.74 0 0 1 13.437-.724l22.138 10.996a7.42 7.42 0 0 0 7.385-.463l30.733-20.401 5.869 8.909-30.733 20.402a18.033 18.033 0 0 1-9.973 2.999z" data-color="1" />
                                                      <path fill="#0B174C" d="M77.76 77.762l5.412 1.271a.183.183 0 0 1 .128.117.178.178 0 0 1-.012.162l-2.901 4.71a2.48 2.48 0 0 0 .355 3.062l5.151 5.172c.813.82 2.067.968 3.05.359l4.764-2.951a.185.185 0 0 1 .171-.008.18.18 0 0 1 .108.125l1.251 5.361a2.467 2.467 0 0 0 2.416 1.918l7.305-.02a2.47 2.47 0 0 0 2.399-1.906l1.3-5.459c.013-.055.052-.101.146-.14a.177.177 0 0 1 .161.013l4.674 2.887c.98.604 2.232.456 3.046-.359l5.183-5.202a2.482 2.482 0 0 0 .359-3.056l-2.913-4.759c-.03-.049-.035-.107 0-.193a.18.18 0 0 1 .123-.107l5.356-1.288a2.476 2.476 0 0 0 1.899-2.406l.027-7.34a2.468 2.468 0 0 0-1.911-2.427l-5.41-1.271c-.055-.013-.101-.053-.132-.127a.181.181 0 0 1 .012-.162l2.9-4.697a2.48 2.48 0 0 0-.353-3.065l-5.16-5.18a2.459 2.459 0 0 0-3.052-.356l-4.75 2.951a.186.186 0 0 1-.171.01.179.179 0 0 1-.108-.125l-1.255-5.362A2.47 2.47 0 0 0 104.913 46l-7.307.02a2.473 2.473 0 0 0-2.398 1.903l-1.305 5.449a.179.179 0 0 1-.104.123l-.047.02a.18.18 0 0 1-.161-.012l-4.665-2.879a2.456 2.456 0 0 0-3.043.361L80.7 56.188a2.482 2.482 0 0 0-.357 3.057l2.909 4.744a.176.176 0 0 1 .016.152l-.02.048a.174.174 0 0 1-.123.107l-5.358 1.285a2.475 2.475 0 0 0-1.899 2.408l-.02 7.348a2.473 2.473 0 0 0 1.912 2.425zm-.138-9.768a.722.722 0 0 1 .554-.702l5.358-1.285a1.933 1.933 0 0 0 1.338-1.153l.019-.047a1.95 1.95 0 0 0-.146-1.741l-2.91-4.744a.725.725 0 0 1 .104-.892l5.185-5.204a.717.717 0 0 1 .886-.104L92.674 55c.529.326 1.186.376 1.8.118.567-.237.99-.736 1.134-1.335l1.304-5.448a.723.723 0 0 1 .7-.556l7.308-.02a.72.72 0 0 1 .703.558l1.255 5.361a1.947 1.947 0 0 0 1.169 1.358 1.936 1.936 0 0 0 1.737-.149l4.75-2.951a.727.727 0 0 1 .89.103l5.161 5.181c.238.239.28.606.103.894l-2.901 4.698a1.955 1.955 0 0 0-.134 1.782c.237.576.74 1.005 1.343 1.147l5.41 1.271c.33.077.559.368.557.707l-.027 7.34a.722.722 0 0 1-.554.702l-5.357 1.288a1.95 1.95 0 0 0-1.35 1.184c-.233.57-.18 1.224.141 1.748l2.913 4.758a.724.724 0 0 1-.105.891l-5.182 5.202a.72.72 0 0 1-.889.106l-4.672-2.887a1.947 1.947 0 0 0-1.791-.123 1.938 1.938 0 0 0-1.14 1.339l-1.3 5.459a.721.721 0 0 1-.699.556l-7.307.02a.717.717 0 0 1-.702-.559l-1.251-5.362a1.944 1.944 0 0 0-2.906-1.212l-4.764 2.95a.723.723 0 0 1-.889-.104L81.98 85.84a.725.725 0 0 1-.104-.893l2.901-4.71c.326-.529.378-1.189.156-1.721l-.02-.052a1.939 1.939 0 0 0-1.342-1.144l-5.412-1.271a.72.72 0 0 1-.557-.707l.02-7.348z" data-color="2" />
                                                      <path fill="#0B174C" d="M101.283 81.787c5.634 0 10.218-4.601 10.218-10.257s-4.584-10.257-10.218-10.257-10.219 4.602-10.219 10.257c0 5.655 4.584 10.257 10.219 10.257zm0-18.756c4.668 0 8.466 3.812 8.466 8.498s-3.798 8.498-8.466 8.498c-4.668 0-8.466-3.812-8.466-8.498-.001-4.685 3.797-8.498 8.466-8.498z" data-color="2" />
                                                      <path fill="#0B174C" d="M152.615 111.234a6.125 6.125 0 0 0-8.09-1.285l-1.075.691a13.455 13.455 0 0 0-12.058-3.21c-4.539-4.049-11.302-4.57-16.409-1.152l-12.844 8.567.083.126-3.424-.76a8.792 8.792 0 0 1-4.261-2.315c-7.153-7.028-17.678-8.916-26.814-4.811L46 116.847l.634 1.422 21.723-9.763c8.549-3.843 18.4-2.076 25.094 4.502a10.338 10.338 0 0 0 5.012 2.723l13.303 2.952a6.45 6.45 0 0 0 1.518.152l.094-.001c.582 0 1.141.108 1.664.3l.012.018.014-.009a4.95 4.95 0 0 1 3.198 4.151l.036.376a4.888 4.888 0 0 1-1.7 4.215l-.473.304.025.039a4.842 4.842 0 0 1-2.727.842l-7.634.022a54.52 54.52 0 0 1-11.366-1.157l-10.089-2.105-.316 1.525 10.089 2.105c3.784.79 7.66 1.19 11.526 1.19h.16l7.634-.022a6.456 6.456 0 0 0 4.044-1.454l27.888-17.913a4.58 4.58 0 0 1 6.05.959 4.62 4.62 0 0 1-1.025 6.764l-40.551 26.914a11.967 11.967 0 0 1-11.907.746l-22.138-10.997a9.182 9.182 0 0 0-8.982.484l-14.691 9.384.833 1.314 14.691-9.384a7.626 7.626 0 0 1 7.46-.402l22.138 10.997a13.45 13.45 0 0 0 5.988 1.401c2.614 0 5.22-.756 7.463-2.244l40.551-26.914a6.186 6.186 0 0 0 1.372-9.049zm-39.36 6.044a5.068 5.068 0 0 1-1.154-.115l-7.979-1.771 11.721-7.818c4.243-2.84 9.776-2.604 13.761.398-.936.355-1.847.807-2.708 1.383l-12.087 8.089a6.307 6.307 0 0 0-1.554-.166zm6.591 6.244l-.036-.376c-.206-2.155-1.473-3.989-3.24-5.008l11.186-7.486c4.452-2.979 10.33-2.582 14.343.856l-22.491 14.446a6.484 6.484 0 0 0 .238-2.432z" data-color="2" />
                                                    </g>
                                                  </svg>
                                                </div>
                                              </div>
                                              <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma9qekte">
                                                <h2 className="font_2 wixui-rich-text__text" style={{ fontSize: "40px" }}>Strengths</h2>
                                              </div>
                                              <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma9qh9yc">
                                                <p className="font_2 wixui-rich-text__text" style={{ fontSize: "16px", lineHeight: "1.3em" }}>
                                                  <span className="color_39 wixui-rich-text__text">
                                                    <span className="wixui-rich-text__text" style={{ letterSpacing: "0.01em" }}>
                                                      <span className="wixui-rich-text__text" style={{ fontSize: "16px" }}>
                                                        <span className="wixui-rich-text__text" style={{ fontFamily: "helvetica-w01-roman, helvetica-w02-roman, helvetica-lt-w10-roman, sans-serif" }}>Our strength lies in blending creativity with technical expertise. We build responsive, secure, and scalable digital experiences that not only look exceptional but also function flawlessly across devices and user environments.</span>
                                                      </span>
                                                    </span>
                                                  </span>
                                                </p>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </section>
                                    <section className="CeUMmm" id="comp-maa60hx3">
                                      <div className="ktMZav" id="bgLayers_comp-maa60hx3">
                                        <div className="V9k0ll etGVsi" />
                                        <div className="etSQ9j" id="bgMedia_comp-maa60hx3" />
                                      </div>
                                      <div className="t7s6hq JR3YXh">
                                        <div className="uf5cBM" style={{ "--divider-layer-i": "3" } as CSSProperties} data-divider-layer="3" />
                                        <div className="uf5cBM" style={{ "--divider-layer-i": "2" } as CSSProperties} data-divider-layer="2" />
                                        <div className="uf5cBM" style={{ "--divider-layer-i": "1" } as CSSProperties} data-divider-layer="1" />
                                        <div className="uf5cBM" style={{ "--divider-layer-i": "0" } as CSSProperties} />
                                      </div>
                                      <div className="Ak0vpt">
                                        <div className="FDI5TK" style={{ "--motion-comp-height": "695px", "--motion-comp-half-height": "348px" } as CSSProperties} id="comp-maa60i3e">
                                          <div className="QG9w8P bxC6yg" id="bgLayers_comp-maa60i3e" data-motion-part="BG_LAYER comp-maa60i3e">
                                            <div className="LNYVZi ayCf9D" />
                                            <div className="ROWgFb" id="bgMedia_comp-maa60i3e" data-motion-part="BG_MEDIA comp-maa60i3e" />
                                          </div>
                                          <div data-mesh-id="comp-maa60i3einlineContent" className="">
                                            <div data-mesh-id="comp-maa60i3einlineContent-gridContainer">
                                              <div id="comp-maa66pgi">
                                                <div className="Exmq9" role="list">
                                                  <div className="TmK0x">
                                                    <div className="_FiCX" role="listitem">
                                                      <div className="FDI5TK" id="comp-maa66pgr__item1">
                                                        <div className="QG9w8P" id="bgLayers_comp-maa66pgr__item1">
                                                          <div className="LNYVZi ayCf9D" />
                                                          <div className="ROWgFb" id="bgMedia_comp-maa66pgr__item1" />
                                                        </div>
                                                        <div data-mesh-id="comp-maa66pgr__item1inlineContent" className="">
                                                          <div data-mesh-id="comp-maa66pgr__item1inlineContent-gridContainer">
                                                            <div className="W4V2qg" id="comp-maa6eo47__item1">
                                                              <div className="apPOZK">
                                                                <img className="gRkIq0 sFiSiq object-cover" loading="lazy" sizes="162px" srcSet="/site-assets/d38592eca611fe98.avif 1x, /site-assets/4e5ed14458bb4976.avif 2x" id="img_comp-maa6eo47__item1" src="/site-assets/d38592eca611fe98.avif" alt="Screenshot 2025-05-04 at 23.54.10.png" width="162" height="147" />
                                                              </div>
                                                            </div>
                                                            <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-maa6m5rd__item1">
                                                              <h4 className="font_4 wixui-rich-text__text" style={{ fontSize: "28px" }}>
                                                                <span className="wixui-rich-text__text" style={{ fontSize: "28px" }}>
                                                                  <span className="color_41 wixui-rich-text__text">Web development</span>
                                                                </span>
                                                              </h4>
                                                            </div>
                                                            <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-maa6o8f5__item1">
                                                              <p className="font_7 wixui-rich-text__text" style={{ fontSize: "15px", textAlign: "justify" }}>
                                                                <span className="wixui-rich-text__text" style={{ fontSize: "15px" }}>Our web development services focus on creating modern, responsive, and user-friendly websites and web applications. Using the latest technologies and frameworks, we build tailored digital experiences that are fast, accessible, and aligned with your brand. From content-driven sites to complex web platforms, we deliver solutions built to perform and grow with your business.</span>
                                                              </p>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                    <div className="_FiCX" role="listitem">
                                                      <div className="FDI5TK" id="comp-maa66pgr__item-j9r9uz7e">
                                                        <div className="QG9w8P" id="bgLayers_comp-maa66pgr__item-j9r9uz7e">
                                                          <div className="LNYVZi ayCf9D" />
                                                          <div className="ROWgFb" id="bgMedia_comp-maa66pgr__item-j9r9uz7e" />
                                                        </div>
                                                        <div data-mesh-id="comp-maa66pgr__item-j9r9uz7einlineContent" className="">
                                                          <div data-mesh-id="comp-maa66pgr__item-j9r9uz7einlineContent-gridContainer">
                                                            <div className="W4V2qg" id="comp-maa6eo47__item-j9r9uz7e">
                                                              <div className="apPOZK">
                                                                <img className="gRkIq0 sFiSiq object-cover" loading="lazy" sizes="162px" srcSet="/site-assets/adfa22db27b1116c.avif 1x, /site-assets/54f846c5b2e71864.avif 2x" id="img_comp-maa6eo47__item-j9r9uz7e" src="/site-assets/adfa22db27b1116c.avif" alt="Screenshot 2025-05-04 at 23.55.38.png" width="162" height="147" />
                                                              </div>
                                                            </div>
                                                            <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-maa6m5rd__item-j9r9uz7e">
                                                              <h4 className="font_4 wixui-rich-text__text" style={{ fontSize: "28px" }}>
                                                                <span className="wixui-rich-text__text" style={{ fontSize: "28px" }}>
                                                                  <span className="color_41 wixui-rich-text__text">Mobile app development</span>
                                                                </span>
                                                              </h4>
                                                            </div>
                                                            <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-maa6o8f5__item-j9r9uz7e">
                                                              <p className="font_7 wixui-rich-text__text" style={{ fontSize: "15px", textAlign: "justify" }}>
                                                                <span className="wixui-rich-text__text" style={{ fontSize: "15px" }}>We develop intuitive, high-performance mobile applications for iOS and Android, enabling businesses to engage users anytime, anywhere. Our mobile solutions combine sleek design with solid architecture, delivering apps that are reliable, secure, and seamlessly integrated with your backend systems.</span>
                                                              </p>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                    <div className="_FiCX" role="listitem">
                                                      <div className="FDI5TK" id="comp-maa66pgr__item-j9r9uxns">
                                                        <div className="QG9w8P" id="bgLayers_comp-maa66pgr__item-j9r9uxns">
                                                          <div className="LNYVZi ayCf9D" />
                                                          <div className="ROWgFb" id="bgMedia_comp-maa66pgr__item-j9r9uxns" />
                                                        </div>
                                                        <div data-mesh-id="comp-maa66pgr__item-j9r9uxnsinlineContent" className="">
                                                          <div data-mesh-id="comp-maa66pgr__item-j9r9uxnsinlineContent-gridContainer">
                                                            <div className="W4V2qg" id="comp-maa6eo47__item-j9r9uxns">
                                                              <div className="apPOZK">
                                                                <img className="gRkIq0 sFiSiq object-cover" loading="lazy" sizes="162px" srcSet="/site-assets/0b281cfafb3f2dd1.avif 1x, /site-assets/e53ba289f84609b4.avif 2x" id="img_comp-maa6eo47__item-j9r9uxns" src="/site-assets/0b281cfafb3f2dd1.avif" alt="Screenshot 2025-05-04 at 23.56.46.png" width="162" height="147" />
                                                              </div>
                                                            </div>
                                                            <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-maa6m5rd__item-j9r9uxns">
                                                              <h4 className="font_4 wixui-rich-text__text" style={{ fontSize: "28px" }}>
                                                                <span className="wixui-rich-text__text" style={{ fontSize: "28px" }}>
                                                                  <span className="color_41 wixui-rich-text__text">IT consultancy</span>
                                                                </span>
                                                              </h4>
                                                            </div>
                                                            <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-maa6o8f5__item-j9r9uxns">
                                                              <p className="font_7 wixui-rich-text__text" style={{ fontSize: "15px", textAlign: "justify" }}>
                                                                <span className="wixui-rich-text__text" style={{ fontSize: "15px" }}>Our IT consultancy services help businesses navigate technology decisions with confidence. We offer expert guidance on digital transformation, enterprise architecture, software strategy, and cloud readiness. Whether you're seeking innovation, efficiency, or a competitive edge, we provide actionable insights and roadmaps to help you achieve long-term success.</span>
                                                              </p>
                                                            </div>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </section>
                                    <div className="qe3oTb ignore-focus" id="comp-mabk27fz" role="region" tabIndex={-1} aria-label="Anchor 1">
                                      <div id="anchor1" />
                                      <span className="TvbeET">Anchor 1</span>
                                    </div>
                                    <div data-mesh-id="comp-m98abjpxinlineContent-wedge-5" />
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
                          <svg preserveAspectRatio="xMidYMid meet" data-bbox="31.5 49 137.001 102.001" viewBox="31.5 49 137.001 102.001" height="200" width="200" xmlns="http://www.w3.org/2000/svg" data-type="color" role="presentation" aria-hidden="true" aria-label="">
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
                          <svg preserveAspectRatio="none" data-bbox="29.5 43 141 114" viewBox="29.5 43 141 114" height="200" width="200" xmlns="http://www.w3.org/2000/svg" role="presentation" aria-hidden="true" aria-label="">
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
            <div className="_7xVID" id="pageBackground_tuckg">
              <div className="QG9w8P" id="bgLayers_pageBackground_tuckg">
                <div className="LNYVZi ayCf9D" />
                <div className="ROWgFb" id="bgMedia_pageBackground_tuckg" />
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
                                    <li className="FWN1UT GrMktH WIf5uD jqR3kU" aria-current="page">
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
                                    <li className="FWN1UT GrMktH WIf5uD">
                                      <div className="keDKhi">
                                        <span className="j945c8">
                                          <a className="G7GdaI" href="/contact-3" target="_self">Contact</a>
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
                  <div className="i0StQr theme-vars" id="tuckg">
                    <div className="pTvOx2" />
                    <div className="JJb9Mt">
                      <div className="wH18kY" id="Containertuckg">
                        <div data-mesh-id="ContainertuckginlineContent" className="">
                          <div data-mesh-id="ContainertuckginlineContent-gridContainer">
                            <section className="Le88gL" id="comp-m98abjpx" tabIndex={-1}>
                              <div className="QG9w8P" id="bgLayers_comp-m98abjpx">
                                <div className="LNYVZi ayCf9D" />
                                <div className="ROWgFb" id="bgMedia_comp-m98abjpx" />
                              </div>
                              <div data-mesh-id="comp-m98abjpxinlineContent" className="">
                                <div data-mesh-id="comp-m98abjpxinlineContent-gridContainer">
                                  <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma9pahdi" data-motion-enter="done">
                                    <h1 className="font_0 wixui-rich-text__text" style={{ fontSize: "28px" }}>Creating long term online solutions for your business</h1>
                                  </div>
                                  <div id="comp-ma9pc5vw">
                                    <a className="StylableButton2545352419__root StylableButton2545352419__forcedColorsBackground stButton3__root StylableButton2545352419__link" aria-label="Services" href="/#anchor1" target="_self">
                                      <span className="StylableButton2545352419__container">
                                        <span className="StylableButton2545352419__label">Services</span>
                                        <span className="StylableButton2545352419__icon" aria-hidden="true">
                                          <span>
                                            <svg data-bbox="13.05 2.55 33.878 54.8" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60">
                                              <g>
                                                <path d="M46.5 28.9L20.6 3c-.6-.6-1.6-.6-2.2 0l-4.8 4.8c-.6.6-.6 1.6 0 2.2l19.8 20-19.9 19.9c-.6.6-.6 1.6 0 2.2l4.8 4.8c.6.6 1.6.6 2.2 0l21-21 4.8-4.8c.8-.6.8-1.6.2-2.2z" />
                                              </g>
                                            </svg>
                                          </span>
                                        </span>
                                      </span>
                                    </a>
                                  </div>
                                  <div className="W4V2qg" id="comp-ma9pfpke" title="d74afb_9405711d676f4c359ff846ce3e976909~mv2.png" data-motion-enter="done">
                                    <div className="apPOZK">
                                      <img className="gRkIq0 sFiSiq object-cover" fetchPriority="high" sizes="280px" srcSet="/site-assets/48266d8732ace651.avif 1x, /site-assets/74c7fc2f70e5a270.avif 2x" id="img_comp-ma9pfpke" src="/site-assets/48266d8732ace651.avif" alt="image.png" width="280" height="180" />
                                    </div>
                                  </div>
                                  <section className="CeUMmm" id="comp-ma9pihnf">
                                    <div className="ktMZav tMGFK1" id="bgLayers_comp-ma9pihnf">
                                      <div className="V9k0ll etGVsi" />
                                      <div className="etSQ9j" id="bgMedia_comp-ma9pihnf" />
                                    </div>
                                    <div className="Ak0vpt">
                                      <div className="FDI5TK" id="comp-ma9piho3">
                                        <div className="QG9w8P bxC6yg" id="bgLayers_comp-ma9piho3">
                                          <div className="LNYVZi ayCf9D" />
                                          <div className="ROWgFb" id="bgMedia_comp-ma9piho3" />
                                        </div>
                                        <div data-mesh-id="comp-ma9piho3inlineContent" className="">
                                          <div data-mesh-id="comp-ma9piho3inlineContent-gridContainer">
                                            <div id="comp-ma9pp0qp">
                                              <div className="iL7Pq5 gx51wo">
                                                <svg preserveAspectRatio="xMidYMid meet" data-bbox="21.5 47.5 157 105" xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="21.5 47.5 157 105" data-type="color" role="presentation" aria-hidden="true" aria-label="">
                                                  <defs />
                                                  <g>
                                                    <path d="M178.5 132.443h-10.25V78.702h-44.924V68.401H178.5v64.042z" fill="#08F3D2" data-color="1" />
                                                    <path fill="#0B174C" d="M123.514 72.608V47.5H21.5v64.674h14.183l16.88 15.218v-15.218h19.546v25.109h70.951V152.5l16.881-15.217h14.182V72.608h-50.609zm-72.446 38.064v13.354l-14.813-13.354h-13.26v-61.67h99.024v23.606h-49.91v2.836h-38.83v1.502h38.83v13.612h-38.83v1.502h38.83v6.168h-38.83v1.502h38.83v10.941H51.068zm121.56 25.109h-13.26l-14.814 13.354v-13.354h-70.95v-61.67h99.024v61.67z" data-color="2" />
                                                    <path fill="#0B174C" d="M82.944 108.209l4.081.96c.042.01.076.039.096.088a.137.137 0 0 1-.009.123l-2.188 3.556a1.874 1.874 0 0 0 .268 2.311l3.884 3.904a1.849 1.849 0 0 0 2.3.271l3.592-2.228a.138.138 0 0 1 .129-.006.132.132 0 0 1 .081.094l.943 4.047a1.861 1.861 0 0 0 1.822 1.448l5.508-.015a1.863 1.863 0 0 0 1.809-1.439l.98-4.121c.01-.041.04-.076.11-.106a.136.136 0 0 1 .121.009l3.524 2.18a1.853 1.853 0 0 0 2.296-.271l3.908-3.927a1.875 1.875 0 0 0 .271-2.307l-2.197-3.592c-.023-.037-.026-.08 0-.146a.134.134 0 0 1 .093-.08l4.039-.972a1.87 1.87 0 0 0 1.432-1.817l.02-5.541a1.862 1.862 0 0 0-1.441-1.832l-4.079-.959c-.041-.01-.076-.04-.099-.096a.135.135 0 0 1 .009-.122l2.187-3.546a1.874 1.874 0 0 0-.266-2.314l-3.891-3.911a1.849 1.849 0 0 0-2.301-.268l-3.582 2.228a.136.136 0 0 1-.129.007.134.134 0 0 1-.081-.094l-.947-4.047a1.862 1.862 0 0 0-1.821-1.445l-5.509.015a1.865 1.865 0 0 0-1.808 1.436l-.984 4.114a.134.134 0 0 1-.079.093l-.036.015a.136.136 0 0 1-.121-.009l-3.518-2.173a1.85 1.85 0 0 0-2.294.273l-3.908 3.928a1.875 1.875 0 0 0-.269 2.308l2.194 3.581a.132.132 0 0 1 .012.115l-.015.036a.133.133 0 0 1-.092.081l-4.04.97c-.841.202-1.43.95-1.432 1.818l-.015 5.547c0 .876.592 1.629 1.442 1.828zm-.104-7.373a.545.545 0 0 1 .417-.53l4.04-.97c.458-.11.836-.438 1.009-.87l.014-.035c.172-.429.131-.92-.11-1.314l-2.194-3.581a.546.546 0 0 1 .079-.673l3.909-3.929a.54.54 0 0 1 .668-.078l3.516 2.173a1.47 1.47 0 0 0 1.357.089c.427-.179.747-.556.855-1.008l.984-4.113a.546.546 0 0 1 .528-.42l5.511-.015c.254 0 .472.173.53.421l.946 4.047c.108.462.435.844.882 1.025.427.172.917.131 1.31-.113l3.582-2.228a.547.547 0 0 1 .671.078l3.891 3.911c.18.18.211.458.077.675l-2.187 3.546a1.482 1.482 0 0 0-.101 1.346c.179.435.558.759 1.013.866l4.079.959a.542.542 0 0 1 .42.534l-.02 5.541a.546.546 0 0 1-.418.53l-4.039.972a1.471 1.471 0 0 0-1.018.894 1.47 1.47 0 0 0 .107 1.32l2.197 3.592a.549.549 0 0 1-.079.673l-3.907 3.927a.542.542 0 0 1-.671.08l-3.523-2.179a1.466 1.466 0 0 0-1.35-.093c-.43.179-.752.557-.86 1.011l-.98 4.121a.545.545 0 0 1-.527.42l-5.51.015a.54.54 0 0 1-.529-.422l-.943-4.048a1.466 1.466 0 0 0-2.191-.915l-3.592 2.227a.546.546 0 0 1-.671-.079l-3.886-3.906a.547.547 0 0 1-.078-.674l2.188-3.556c.246-.399.285-.897.117-1.3l-.015-.039a1.462 1.462 0 0 0-1.012-.864l-4.081-.96a.543.543 0 0 1-.42-.534l.015-5.547z" data-color="2" />
                                                    <path fill="#0B174C" d="M100.681 111.248c4.248 0 7.705-3.474 7.705-7.743 0-4.27-3.456-7.743-7.705-7.743-4.248 0-7.705 3.474-7.705 7.743s3.457 7.743 7.705 7.743zm0-14.159c3.52 0 6.384 2.878 6.384 6.415s-2.864 6.415-6.384 6.415c-3.52 0-6.384-2.878-6.384-6.415s2.864-6.415 6.384-6.415z" data-color="2" />
                                                    <path d="M165.252 92.018v1.502h-39.254v-1.502h39.254z" fill="#0B174C" data-color="2" />
                                                    <path d="M165.252 99.461v1.502h-10.24v-1.502h10.24z" fill="#0B174C" data-color="2" />
                                                    <path d="M146.82 99.461v1.502h-20.822v-1.502h20.822z" fill="#0B174C" data-color="2" />
                                                    <path d="M165.252 106.904v1.502h-39.254v-1.502h39.254z" fill="#0B174C" data-color="2" />
                                                    <path d="M165.252 114.347v1.502h-39.254v-1.502h39.254z" fill="#0B174C" data-color="2" />
                                                    <path d="M110.678 60.559v1.502H33.279v-1.502h77.399z" fill="#0B174C" data-color="2" />
                                                    <path d="M110.678 68.002v1.502H66.735v-1.502h43.943z" fill="#0B174C" data-color="2" />
                                                    <path d="M54.101 68.002v1.502H33.279v-1.502h20.822z" fill="#0B174C" data-color="2" />
                                                    <path d="M62.483 82.887v1.502H33.279v-1.502h29.204z" fill="#0B174C" data-color="2" />
                                                  </g>
                                                </svg>
                                              </div>
                                            </div>
                                            <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma9pkffg">
                                              <h2 className="font_2 wixui-rich-text__text" style={{ fontSize: "30px" }}>Insights</h2>
                                            </div>
                                            <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma9q0xf0">
                                              <p className="font_2 wixui-rich-text__text" style={{ fontSize: "16px", lineHeight: "1.3em" }}>
                                                <span className="color_39 wixui-rich-text__text">
                                                  <span className="wixui-rich-text__text" style={{ letterSpacing: "0.01em" }}>
                                                    <span className="wixui-rich-text__text" style={{ fontSize: "16px" }}>
                                                      <span className="wixui-rich-text__text" style={{ fontFamily: "helvetica-w01-roman,helvetica-w02-roman,helvetica-lt-w10-roman,sans-serif" }}>R &amp; J Group Ltd is a UK-based technology consultancy with a core focus on delivering bespoke Web Development solutions that power business growth and digital transformation.</span>
                                                    </span>
                                                  </span>
                                                </span>
                                              </p>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                      <div className="FDI5TK" id="comp-ma9pj4cm">
                                        <div className="QG9w8P bxC6yg" id="bgLayers_comp-ma9pj4cm">
                                          <div className="LNYVZi ayCf9D" />
                                          <div className="ROWgFb" id="bgMedia_comp-ma9pj4cm" />
                                        </div>
                                        <div data-mesh-id="comp-ma9pj4cminlineContent" className="">
                                          <div data-mesh-id="comp-ma9pj4cminlineContent-gridContainer">
                                            <div id="comp-ma9qfgpb">
                                              <div className="iL7Pq5 gx51wo">
                                                <svg preserveAspectRatio="xMidYMid meet" data-bbox="36 54.501 128.002 90.998" xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="36 54.501 128.002 90.998" data-type="color" role="presentation" aria-hidden="true" aria-label="">
                                                  <defs />
                                                  <g>
                                                    <path fill="#08F3D2" d="M112.861 128.094H58.998C46.317 128.094 36 117.845 36 105.247a22.693 22.693 0 0 1 6.063-15.456 22.986 22.986 0 0 1 12.142-6.889c1.693-7.52 5.78-14.356 11.686-19.467a36.716 36.716 0 0 1 24.028-8.934c3.671 0 7.296.54 10.776 1.604L97.55 66.249a26.044 26.044 0 0 0-7.631-1.134c-12.764 0-23.785 9.443-25.634 21.965-.478 3.233-3.113 5.696-6.408 5.988-6.381.568-11.194 5.804-11.194 12.18 0 6.745 5.524 12.233 12.314 12.233h53.862v10.613z" data-color="1" />
                                                    <path fill="#0B174C" d="M114.841 126.323l5.435 1.263a.182.182 0 0 1 .128.116.176.176 0 0 1-.012.161l-2.913 4.681a2.445 2.445 0 0 0 .356 3.042l5.173 5.14a2.484 2.484 0 0 0 3.063.357l4.784-2.933a.187.187 0 0 1 .172-.008.177.177 0 0 1 .108.124l1.256 5.327a2.471 2.471 0 0 0 2.426 1.906l7.335-.02a2.474 2.474 0 0 0 2.409-1.894l1.305-5.425c.013-.055.053-.1.147-.139a.182.182 0 0 1 .161.012l4.693 2.869a2.49 2.49 0 0 0 3.058-.357l5.204-5.17a2.449 2.449 0 0 0 .361-3.037l-2.925-4.729c-.03-.048-.035-.106 0-.192a.181.181 0 0 1 .124-.106l5.379-1.28a2.467 2.467 0 0 0 1.907-2.391l.027-7.294a2.459 2.459 0 0 0-1.918-2.412l-5.432-1.263c-.055-.013-.101-.052-.132-.126a.18.18 0 0 1 .012-.161l2.912-4.668a2.445 2.445 0 0 0-.354-3.046l-5.182-5.148a2.486 2.486 0 0 0-3.064-.353l-4.77 2.933a.186.186 0 0 1-.171.01.177.177 0 0 1-.108-.124l-1.26-5.328a2.474 2.474 0 0 0-2.425-1.902l-7.337.02a2.478 2.478 0 0 0-2.408 1.891l-1.31 5.415a.176.176 0 0 1-.105.122l-.047.02a.182.182 0 0 1-.161-.012l-4.684-2.861a2.485 2.485 0 0 0-3.055.359l-5.205 5.17a2.446 2.446 0 0 0-.358 3.038l2.921 4.714a.174.174 0 0 1 .016.151l-.02.048a.18.18 0 0 1-.123.106l-5.38 1.277a2.462 2.462 0 0 0-1.906 2.393l-.02 7.302a2.452 2.452 0 0 0 1.913 2.412zm-.138-9.706a.718.718 0 0 1 .556-.697l5.38-1.277a1.932 1.932 0 0 0 1.343-1.146l.019-.047a1.92 1.92 0 0 0-.146-1.73l-2.922-4.714a.715.715 0 0 1 .105-.886l5.206-5.171a.724.724 0 0 1 .889-.103l4.683 2.86c.531.324 1.19.374 1.807.117a1.937 1.937 0 0 0 1.139-1.327l1.31-5.414a.723.723 0 0 1 .703-.552l7.339-.02c.338 0 .628.228.706.555l1.26 5.328a1.94 1.94 0 0 0 1.174 1.349 1.957 1.957 0 0 0 1.744-.149l4.77-2.933a.737.737 0 0 1 .894.102l5.182 5.148a.712.712 0 0 1 .103.888l-2.913 4.668a1.926 1.926 0 0 0-.134 1.771c.238.573.743.999 1.349 1.14l5.432 1.263a.718.718 0 0 1 .56.703l-.027 7.294a.72.72 0 0 1-.556.698l-5.379 1.28a1.956 1.956 0 0 0-1.356 1.176 1.916 1.916 0 0 0 .142 1.737l2.925 4.728a.715.715 0 0 1-.106.886l-5.204 5.169a.727.727 0 0 1-.893.105l-4.692-2.869a1.974 1.974 0 0 0-1.798-.122 1.934 1.934 0 0 0-1.145 1.331l-1.305 5.425a.721.721 0 0 1-.702.552l-7.337.02a.72.72 0 0 1-.705-.556l-1.256-5.328a1.937 1.937 0 0 0-1.176-1.351 1.945 1.945 0 0 0-1.742.147l-4.784 2.932a.733.733 0 0 1-.893-.103l-5.175-5.141a.712.712 0 0 1-.104-.887l2.913-4.681c.328-.526.38-1.181.156-1.711l-.02-.051a1.942 1.942 0 0 0-1.348-1.137l-5.435-1.263a.72.72 0 0 1-.56-.703l.024-7.303z" data-color="2" />
                                                    <path fill="#0B174C" d="M138.461 130.323c5.658 0 10.26-4.573 10.26-10.193 0-5.62-4.603-10.193-10.26-10.193-5.658 0-10.261 4.573-10.261 10.193.001 5.62 4.604 10.193 10.261 10.193zm0-18.638c4.687 0 8.501 3.789 8.501 8.445 0 4.656-3.814 8.445-8.501 8.445-4.688 0-8.501-3.788-8.501-8.445s3.814-8.445 8.501-8.445z" data-color="2" />
                                                    <path fill="#0B174C" d="M114.196 123.561H58.998c-10.165 0-18.435-8.216-18.435-18.314 0-9.545 7.209-17.385 16.769-18.237.463-.041.832-.376.897-.814 1.105-7.481 4.891-14.351 10.659-19.344a32.136 32.136 0 0 1 21.031-7.819c11.42 0 22.06 6.118 27.768 15.966a1.48 1.48 0 0 0 1.025.711c.43.077.868-.036 1.199-.309a13.3 13.3 0 0 1 8.452-3.032c7.296 0 13.231 5.896 13.231 13.144 0 .264-.008.526-.024.786a.6.6 0 0 0 .162.452.583.583 0 0 0 .426.182h3.282c10.165 0 18.435 8.216 18.435 18.314 0 3.231-.859 6.407-2.483 9.185l-1.347-.777a16.675 16.675 0 0 0 2.272-8.407c0-9.245-7.571-16.766-16.877-16.766h-3.282a2.129 2.129 0 0 1-1.56-.669 2.154 2.154 0 0 1-.583-1.607c.014-.229.021-.459.021-.691 0-6.394-5.236-11.596-11.673-11.596-2.72 0-5.368.95-7.456 2.674-.686.566-1.585.8-2.47.643a3.032 3.032 0 0 1-2.1-1.462c-5.431-9.37-15.554-15.19-26.418-15.19a30.572 30.572 0 0 0-20.007 7.438c-5.489 4.75-9.09 11.285-10.141 18.401-.17 1.15-1.115 2.026-2.299 2.132-8.751.779-15.35 7.956-15.35 16.695 0 9.245 7.571 16.766 16.877 16.766h55.198v1.545z" data-color="2" />
                                                  </g>
                                                </svg>
                                              </div>
                                            </div>
                                            <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma9q9o5w">
                                              <h2 className="font_2 wixui-rich-text__text" style={{ fontSize: "38px" }}>Services</h2>
                                            </div>
                                            <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma9qgkhr">
                                              <p className="font_2 wixui-rich-text__text" style={{ fontSize: "16px", lineHeight: "1.3em" }}>
                                                <span className="color_39 wixui-rich-text__text">
                                                  <span className="wixui-rich-text__text" style={{ letterSpacing: "0.01em" }}>
                                                    <span className="wixui-rich-text__text" style={{ fontSize: "16px" }}>
                                                      <span className="wixui-rich-text__text" style={{ fontFamily: "helvetica-w01-roman,helvetica-w02-roman,helvetica-lt-w10-roman,sans-serif" }}>We specialise in crafting high-performance websites and web applications tailored to meet the unique needs of each client—whether it's a sleek marketing site, a complex enterprise portal, or a fully custom web platform.</span>
                                                    </span>
                                                  </span>
                                                </span>
                                              </p>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                      <div className="FDI5TK" id="comp-ma9pjiiq">
                                        <div className="QG9w8P" id="bgLayers_comp-ma9pjiiq">
                                          <div className="LNYVZi ayCf9D" />
                                          <div className="ROWgFb" id="bgMedia_comp-ma9pjiiq" />
                                        </div>
                                        <div data-mesh-id="comp-ma9pjiiqinlineContent" className="">
                                          <div data-mesh-id="comp-ma9pjiiqinlineContent-gridContainer">
                                            <div id="comp-ma9qdwna">
                                              <div className="iL7Pq5 gx51wo">
                                                <svg preserveAspectRatio="xMidYMid meet" data-bbox="46 46 108 108" xmlns="http://www.w3.org/2000/svg" width="200" height="200" viewBox="46 46 108 108" data-type="color" role="presentation" aria-hidden="true" aria-label="">
                                                  <defs />
                                                  <g>
                                                    <path fill="#08F3D2" d="M103.227 154c-2.736 0-5.479-.619-8.001-1.872l-22.138-10.997a3.073 3.073 0 0 0-3.005.162l-14.691 9.384-5.712-9.011 14.691-9.384a13.74 13.74 0 0 1 13.437-.724l22.138 10.996a7.42 7.42 0 0 0 7.385-.463l30.733-20.401 5.869 8.909-30.733 20.402a18.033 18.033 0 0 1-9.973 2.999z" data-color="1" />
                                                    <path fill="#0B174C" d="M77.76 77.762l5.412 1.271a.183.183 0 0 1 .128.117.178.178 0 0 1-.012.162l-2.901 4.71a2.48 2.48 0 0 0 .355 3.062l5.151 5.172c.813.82 2.067.968 3.05.359l4.764-2.951a.185.185 0 0 1 .171-.008.18.18 0 0 1 .108.125l1.251 5.361a2.467 2.467 0 0 0 2.416 1.918l7.305-.02a2.47 2.47 0 0 0 2.399-1.906l1.3-5.459c.013-.055.052-.101.146-.14a.177.177 0 0 1 .161.013l4.674 2.887c.98.604 2.232.456 3.046-.359l5.183-5.202a2.482 2.482 0 0 0 .359-3.056l-2.913-4.759c-.03-.049-.035-.107 0-.193a.18.18 0 0 1 .123-.107l5.356-1.288a2.476 2.476 0 0 0 1.899-2.406l.027-7.34a2.468 2.468 0 0 0-1.911-2.427l-5.41-1.271c-.055-.013-.101-.053-.132-.127a.181.181 0 0 1 .012-.162l2.9-4.697a2.48 2.48 0 0 0-.353-3.065l-5.16-5.18a2.459 2.459 0 0 0-3.052-.356l-4.75 2.951a.186.186 0 0 1-.171.01.179.179 0 0 1-.108-.125l-1.255-5.362A2.47 2.47 0 0 0 104.913 46l-7.307.02a2.473 2.473 0 0 0-2.398 1.903l-1.305 5.449a.179.179 0 0 1-.104.123l-.047.02a.18.18 0 0 1-.161-.012l-4.665-2.879a2.456 2.456 0 0 0-3.043.361L80.7 56.188a2.482 2.482 0 0 0-.357 3.057l2.909 4.744a.176.176 0 0 1 .016.152l-.02.048a.174.174 0 0 1-.123.107l-5.358 1.285a2.475 2.475 0 0 0-1.899 2.408l-.02 7.348a2.473 2.473 0 0 0 1.912 2.425zm-.138-9.768a.722.722 0 0 1 .554-.702l5.358-1.285a1.933 1.933 0 0 0 1.338-1.153l.019-.047a1.95 1.95 0 0 0-.146-1.741l-2.91-4.744a.725.725 0 0 1 .104-.892l5.185-5.204a.717.717 0 0 1 .886-.104L92.674 55c.529.326 1.186.376 1.8.118.567-.237.99-.736 1.134-1.335l1.304-5.448a.723.723 0 0 1 .7-.556l7.308-.02a.72.72 0 0 1 .703.558l1.255 5.361a1.947 1.947 0 0 0 1.169 1.358 1.936 1.936 0 0 0 1.737-.149l4.75-2.951a.727.727 0 0 1 .89.103l5.161 5.181c.238.239.28.606.103.894l-2.901 4.698a1.955 1.955 0 0 0-.134 1.782c.237.576.74 1.005 1.343 1.147l5.41 1.271c.33.077.559.368.557.707l-.027 7.34a.722.722 0 0 1-.554.702l-5.357 1.288a1.95 1.95 0 0 0-1.35 1.184c-.233.57-.18 1.224.141 1.748l2.913 4.758a.724.724 0 0 1-.105.891l-5.182 5.202a.72.72 0 0 1-.889.106l-4.672-2.887a1.947 1.947 0 0 0-1.791-.123 1.938 1.938 0 0 0-1.14 1.339l-1.3 5.459a.721.721 0 0 1-.699.556l-7.307.02a.717.717 0 0 1-.702-.559l-1.251-5.362a1.944 1.944 0 0 0-2.906-1.212l-4.764 2.95a.723.723 0 0 1-.889-.104L81.98 85.84a.725.725 0 0 1-.104-.893l2.901-4.71c.326-.529.378-1.189.156-1.721l-.02-.052a1.939 1.939 0 0 0-1.342-1.144l-5.412-1.271a.72.72 0 0 1-.557-.707l.02-7.348z" data-color="2" />
                                                    <path fill="#0B174C" d="M101.283 81.787c5.634 0 10.218-4.601 10.218-10.257s-4.584-10.257-10.218-10.257-10.219 4.602-10.219 10.257c0 5.655 4.584 10.257 10.219 10.257zm0-18.756c4.668 0 8.466 3.812 8.466 8.498s-3.798 8.498-8.466 8.498c-4.668 0-8.466-3.812-8.466-8.498-.001-4.685 3.797-8.498 8.466-8.498z" data-color="2" />
                                                    <path fill="#0B174C" d="M152.615 111.234a6.125 6.125 0 0 0-8.09-1.285l-1.075.691a13.455 13.455 0 0 0-12.058-3.21c-4.539-4.049-11.302-4.57-16.409-1.152l-12.844 8.567.083.126-3.424-.76a8.792 8.792 0 0 1-4.261-2.315c-7.153-7.028-17.678-8.916-26.814-4.811L46 116.847l.634 1.422 21.723-9.763c8.549-3.843 18.4-2.076 25.094 4.502a10.338 10.338 0 0 0 5.012 2.723l13.303 2.952a6.45 6.45 0 0 0 1.518.152l.094-.001c.582 0 1.141.108 1.664.3l.012.018.014-.009a4.95 4.95 0 0 1 3.198 4.151l.036.376a4.888 4.888 0 0 1-1.7 4.215l-.473.304.025.039a4.842 4.842 0 0 1-2.727.842l-7.634.022a54.52 54.52 0 0 1-11.366-1.157l-10.089-2.105-.316 1.525 10.089 2.105c3.784.79 7.66 1.19 11.526 1.19h.16l7.634-.022a6.456 6.456 0 0 0 4.044-1.454l27.888-17.913a4.58 4.58 0 0 1 6.05.959 4.62 4.62 0 0 1-1.025 6.764l-40.551 26.914a11.967 11.967 0 0 1-11.907.746l-22.138-10.997a9.182 9.182 0 0 0-8.982.484l-14.691 9.384.833 1.314 14.691-9.384a7.626 7.626 0 0 1 7.46-.402l22.138 10.997a13.45 13.45 0 0 0 5.988 1.401c2.614 0 5.22-.756 7.463-2.244l40.551-26.914a6.186 6.186 0 0 0 1.372-9.049zm-39.36 6.044a5.068 5.068 0 0 1-1.154-.115l-7.979-1.771 11.721-7.818c4.243-2.84 9.776-2.604 13.761.398-.936.355-1.847.807-2.708 1.383l-12.087 8.089a6.307 6.307 0 0 0-1.554-.166zm6.591 6.244l-.036-.376c-.206-2.155-1.473-3.989-3.24-5.008l11.186-7.486c4.452-2.979 10.33-2.582 14.343.856l-22.491 14.446a6.484 6.484 0 0 0 .238-2.432z" data-color="2" />
                                                  </g>
                                                </svg>
                                              </div>
                                            </div>
                                            <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma9qekte">
                                              <h2 className="font_2 wixui-rich-text__text" style={{ fontSize: "38px" }}>Strengths</h2>
                                            </div>
                                            <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-ma9qh9yc">
                                              <p className="font_2 wixui-rich-text__text" style={{ fontSize: "16px", lineHeight: "1.3em" }}>
                                                <span className="color_39 wixui-rich-text__text">
                                                  <span className="wixui-rich-text__text" style={{ letterSpacing: "0.01em" }}>
                                                    <span className="wixui-rich-text__text" style={{ fontSize: "16px" }}>
                                                      <span className="wixui-rich-text__text" style={{ fontFamily: "helvetica-w01-roman,helvetica-w02-roman,helvetica-lt-w10-roman,sans-serif" }}>Our strength lies in blending creativity with technical expertise. We build responsive, secure, and scalable digital experiences that not only look exceptional but also function flawlessly across devices and user environments.</span>
                                                    </span>
                                                  </span>
                                                </span>
                                              </p>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </section>
                                  <section className="CeUMmm" id="comp-maa60hx3">
                                    <div className="ktMZav" id="bgLayers_comp-maa60hx3">
                                      <div className="V9k0ll etGVsi" />
                                      <div className="etSQ9j" id="bgMedia_comp-maa60hx3" />
                                    </div>
                                    <div className="t7s6hq JR3YXh">
                                      <div className="uf5cBM" style={{ "--divider-layer-i": "3" } as CSSProperties} data-divider-layer="3" />
                                      <div className="uf5cBM" style={{ "--divider-layer-i": "2" } as CSSProperties} data-divider-layer="2" />
                                      <div className="uf5cBM" style={{ "--divider-layer-i": "1" } as CSSProperties} data-divider-layer="1" />
                                      <div className="uf5cBM" style={{ "--divider-layer-i": "0" } as CSSProperties} />
                                    </div>
                                    <div className="Ak0vpt">
                                      <div className="FDI5TK" id="comp-maa60i3e">
                                        <div className="QG9w8P bxC6yg" id="bgLayers_comp-maa60i3e" data-motion-part="BG_LAYER comp-maa60i3e">
                                          <div className="LNYVZi ayCf9D" />
                                          <div className="ROWgFb" id="bgMedia_comp-maa60i3e" data-motion-part="BG_MEDIA comp-maa60i3e" />
                                        </div>
                                        <div data-mesh-id="comp-maa60i3einlineContent" className="">
                                          <div data-mesh-id="comp-maa60i3einlineContent-gridContainer">
                                            <div id="comp-maa66pgi">
                                              <div className="Exmq9" role="list">
                                                <div className="TmK0x">
                                                  <div className="_FiCX" role="listitem">
                                                    <div className="FDI5TK" id="comp-maa66pgr__item1">
                                                      <div className="QG9w8P" id="bgLayers_comp-maa66pgr__item1">
                                                        <div className="LNYVZi ayCf9D" />
                                                        <div className="ROWgFb" id="bgMedia_comp-maa66pgr__item1" />
                                                      </div>
                                                      <div data-mesh-id="comp-maa66pgr__item1inlineContent" className="">
                                                        <div data-mesh-id="comp-maa66pgr__item1inlineContent-gridContainer">
                                                          <div className="W4V2qg" id="comp-maa6eo47__item1">
                                                            <div className="apPOZK">
                                                              <img className="gRkIq0 sFiSiq object-cover" loading="lazy" sizes="119px" srcSet="/site-assets/bc29dfd6c7d0fc24.avif 1x, /site-assets/f89f71853a682093.avif 2x" id="img_comp-maa6eo47__item1" src="/site-assets/bc29dfd6c7d0fc24.avif" alt="Screenshot 2025-05-04 at 23.54.10.png" width="119" height="106" />
                                                            </div>
                                                          </div>
                                                          <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-maa6m5rd__item1">
                                                            <h4 className="font_4 wixui-rich-text__text" style={{ fontSize: "20px" }}>
                                                              <span className="wixui-rich-text__text" style={{ fontSize: "20px" }}>
                                                                <span className="color_41 wixui-rich-text__text">Web development</span>
                                                              </span>
                                                            </h4>
                                                          </div>
                                                          <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-maa6o8f5__item1">
                                                            <p className="font_7 wixui-rich-text__text" style={{ fontSize: "15px", textAlign: "justify" }}>
                                                              <span className="wixui-rich-text__text" style={{ fontSize: "15px" }}>Our web development services focus on creating modern, responsive, and user-friendly websites and web applications. Using the latest technologies and frameworks, we build tailored digital experiences that are fast, accessible, and aligned with your brand. From content-driven sites to complex web platforms, we deliver solutions built to perform and grow with your business.</span>
                                                            </p>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                  <div className="_FiCX" role="listitem">
                                                    <div className="FDI5TK" id="comp-maa66pgr__item-j9r9uz7e">
                                                      <div className="QG9w8P" id="bgLayers_comp-maa66pgr__item-j9r9uz7e">
                                                        <div className="LNYVZi ayCf9D" />
                                                        <div className="ROWgFb" id="bgMedia_comp-maa66pgr__item-j9r9uz7e" />
                                                      </div>
                                                      <div data-mesh-id="comp-maa66pgr__item-j9r9uz7einlineContent" className="">
                                                        <div data-mesh-id="comp-maa66pgr__item-j9r9uz7einlineContent-gridContainer">
                                                          <div className="W4V2qg" id="comp-maa6eo47__item-j9r9uz7e">
                                                            <div className="apPOZK">
                                                              <img className="gRkIq0 sFiSiq object-cover" loading="lazy" sizes="119px" srcSet="/site-assets/44bc3504109c220d.avif 1x, /site-assets/0373ce1e3bb1cba7.avif 2x" id="img_comp-maa6eo47__item-j9r9uz7e" src="/site-assets/44bc3504109c220d.avif" alt="Screenshot 2025-05-04 at 23.55.38.png" width="119" height="106" />
                                                            </div>
                                                          </div>
                                                          <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-maa6m5rd__item-j9r9uz7e">
                                                            <h4 className="font_4 wixui-rich-text__text" style={{ fontSize: "20px" }}>
                                                              <span className="wixui-rich-text__text" style={{ fontSize: "20px" }}>
                                                                <span className="color_41 wixui-rich-text__text">Mobile app development</span>
                                                              </span>
                                                            </h4>
                                                          </div>
                                                          <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-maa6o8f5__item-j9r9uz7e">
                                                            <p className="font_7 wixui-rich-text__text" style={{ fontSize: "15px", textAlign: "justify" }}>
                                                              <span className="wixui-rich-text__text" style={{ fontSize: "15px" }}>We develop intuitive, high-performance mobile applications for iOS and Android, enabling businesses to engage users anytime, anywhere. Our mobile solutions combine sleek design with solid architecture, delivering apps that are reliable, secure, and seamlessly integrated with your backend systems.</span>
                                                            </p>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                  <div className="_FiCX" role="listitem">
                                                    <div className="FDI5TK" id="comp-maa66pgr__item-j9r9uxns">
                                                      <div className="QG9w8P" id="bgLayers_comp-maa66pgr__item-j9r9uxns">
                                                        <div className="LNYVZi ayCf9D" />
                                                        <div className="ROWgFb" id="bgMedia_comp-maa66pgr__item-j9r9uxns" />
                                                      </div>
                                                      <div data-mesh-id="comp-maa66pgr__item-j9r9uxnsinlineContent" className="">
                                                        <div data-mesh-id="comp-maa66pgr__item-j9r9uxnsinlineContent-gridContainer">
                                                          <div className="W4V2qg" id="comp-maa6eo47__item-j9r9uxns">
                                                            <div className="apPOZK">
                                                              <img className="gRkIq0 sFiSiq object-cover" loading="lazy" sizes="119px" srcSet="/site-assets/a447dd45ddee7846.avif 1x, /site-assets/410f6bba87af8f24.avif 2x" id="img_comp-maa6eo47__item-j9r9uxns" src="/site-assets/a447dd45ddee7846.avif" alt="Screenshot 2025-05-04 at 23.56.46.png" width="119" height="106" />
                                                            </div>
                                                          </div>
                                                          <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-maa6m5rd__item-j9r9uxns">
                                                            <h4 className="font_4 wixui-rich-text__text" style={{ fontSize: "20px" }}>
                                                              <span className="wixui-rich-text__text" style={{ fontSize: "20px" }}>
                                                                <span className="color_41 wixui-rich-text__text">IT consultancy</span>
                                                              </span>
                                                            </h4>
                                                          </div>
                                                          <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-maa6o8f5__item-j9r9uxns">
                                                            <p className="font_7 wixui-rich-text__text" style={{ fontSize: "15px", textAlign: "justify" }}>
                                                              <span className="wixui-rich-text__text" style={{ fontSize: "15px" }}>Our IT consultancy services help businesses navigate technology decisions with confidence. We offer expert guidance on digital transformation, enterprise architecture, software strategy, and cloud readiness. Whether you're seeking innovation, efficiency, or a competitive edge, we provide actionable insights and roadmaps to help you achieve long-term success.</span>
                                                            </p>
                                                          </div>
                                                        </div>
                                                      </div>
                                                    </div>
                                                  </div>
                                                </div>
                                              </div>
                                            </div>
                                          </div>
                                        </div>
                                      </div>
                                    </div>
                                  </section>
                                  <div className="qe3oTb ignore-focus" id="comp-mabk27fz" role="region" tabIndex={-1} aria-label="Anchor 1">
                                    <div id="anchor1" />
                                    <span className="TvbeET">Anchor 1</span>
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
                          <svg preserveAspectRatio="xMidYMid meet" data-bbox="31.5 49 137.001 102.001" viewBox="31.5 49 137.001 102.001" height="200" width="200" xmlns="http://www.w3.org/2000/svg" data-type="color" role="presentation" aria-hidden="true" aria-label="">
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
                          <svg preserveAspectRatio="none" data-bbox="29.5 43 141 114" viewBox="29.5 43 141 114" height="200" width="200" xmlns="http://www.w3.org/2000/svg" role="presentation" aria-hidden="true" aria-label="">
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
                  <svg preserveAspectRatio="xMidYMid meet" data-bbox="20 20 160 160" xmlns="http://www.w3.org/2000/svg" viewBox="20 20 160 160" height="100%" width="100%" data-type="color" role="presentation" aria-hidden="true" aria-label="">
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

