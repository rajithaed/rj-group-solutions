import { useSyncExternalStore, useEffect, useRef, useState } from "react";
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestHeader, getResponseHeader, setResponseHeader } from "@tanstack/react-start/server";
import { createFileRoute } from "@tanstack/react-router";
import capturedCSS from "../styles/pages/privacy-and-terms-of-service.css?raw";
import "../styles/import-repairs.css";
export const Route = createFileRoute("/privacy-and-terms-of-service")({
  loader: () => ({ importedPhoneProfile: importedRequestPhone() }),
  head: ({ loaderData }) => ({ meta: [{ title: "Privacy and Terms | R & J Group Ltd" }, { name: "description", content: "Read the privacy policy and terms of service for R & J Group Ltd." }, { property: "og:title", content: "Privacy and Terms | R & J Group Ltd" }, { property: "og:description", content: "Read the privacy policy and terms of service for R & J Group Ltd." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }, ...(loaderData?.importedPhoneProfile ? [{ name: "viewport", content: "width=320, user-scalable=yes" }] : [])] }),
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
              <div className="_7xVID" id="pageBackground_zzor9">
                <div className="QG9w8P" id="bgLayers_pageBackground_zzor9">
                  <div className="LNYVZi ayCf9D" />
                  <div className="ROWgFb" id="bgMedia_pageBackground_zzor9" />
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
                    <div className="i0StQr theme-vars" id="zzor9">
                      <div className="pTvOx2" />
                      <div className="JJb9Mt">
                        <div className="wH18kY" id="Containerzzor9">
                          <div data-mesh-id="Containerzzor9inlineContent" className="">
                            <div data-mesh-id="Containerzzor9inlineContent-gridContainer">
                              <section className="Le88gL" id="comp-ma8pyf5a" tabIndex={-1}>
                                <div className="QG9w8P" id="bgLayers_comp-ma8pyf5a">
                                  <div className="LNYVZi ayCf9D" />
                                  <div className="ROWgFb" id="bgMedia_comp-ma8pyf5a" />
                                </div>
                                <div data-mesh-id="comp-ma8pyf5ainlineContent" className="">
                                  <div data-mesh-id="comp-ma8pyf5ainlineContent-gridContainer">
                                    <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-maa9pook">
                                      <h2 className="font_2 wixui-rich-text__text" style={{ fontSize: "40px" }}>
                                        <span className="color_41 wixui-rich-text__text">Privacy Policy</span>
                                      </h2>
                                      <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}><br className="wixui-rich-text__text" />
      Company: R &amp; J Group Ltd<br className="wixui-rich-text__text" />
      Registered in England and Wales</p>
                                      <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>
                                        <span className="wixGuard wixui-rich-text__text">​</span>
                                      </p>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}>1. Introduction</h3>
                                      <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>At R &amp; J Group Ltd, we are committed to protecting your privacy and handling your data transparently and securely. This Privacy Policy outlines how we collect, use, store, and protect your personal information in accordance with the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.</p>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}> </h3>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}>2. Information We Collect</h3>
                                      <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>We may collect and process the following types of personal data:</p>
                                      <ul className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>
                                        <li className="wixui-rich-text__text">
                                          <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>Name, email address, and contact details</p>
                                        </li>
                                        <li className="wixui-rich-text__text">
                                          <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>Company or job information</p>
                                        </li>
                                        <li className="wixui-rich-text__text">
                                          <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>Usage data (e.g., website visits, IP address, browser type)</p>
                                        </li>
                                        <li className="wixui-rich-text__text">
                                          <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>Any other information you voluntarily provide through our website or services</p>
                                        </li>
                                      </ul>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}> </h3>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}>3. How We Use Your Information</h3>
                                      <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>We use your personal data to:</p>
                                      <ul className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>
                                        <li className="wixui-rich-text__text">
                                          <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>Provide and manage our products and services</p>
                                        </li>
                                        <li className="wixui-rich-text__text">
                                          <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>Communicate with you, including responding to inquiries</p>
                                        </li>
                                        <li className="wixui-rich-text__text">
                                          <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>Improve our website and services</p>
                                        </li>
                                        <li className="wixui-rich-text__text">
                                          <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>Comply with legal obligations</p>
                                        </li>
                                      </ul>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}> </h3>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}>4. Data Sharing</h3>
                                      <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>We do not sell your personal data. We may share it with:</p>
                                      <ul className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>
                                        <li className="wixui-rich-text__text">
                                          <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>Trusted third-party service providers who help us operate our business</p>
                                        </li>
                                        <li className="wixui-rich-text__text">
                                          <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>Authorities when required by law or regulation</p>
                                        </li>
                                      </ul>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}> </h3>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}>5. Data Retention</h3>
                                      <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>We only keep your data for as long as necessary to fulfill the purposes outlined in this policy or to comply with legal obligations.</p>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}> </h3>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}>6. Your Rights</h3>
                                      <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>You have the right to:</p>
                                      <ul className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>
                                        <li className="wixui-rich-text__text">
                                          <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>Access the personal data we hold about you</p>
                                        </li>
                                        <li className="wixui-rich-text__text">
                                          <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>Request correction or deletion of your data</p>
                                        </li>
                                        <li className="wixui-rich-text__text">
                                          <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>Object to or restrict processing</p>
                                        </li>
                                        <li className="wixui-rich-text__text">
                                          <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>Withdraw consent at any time</p>
                                        </li>
                                      </ul>
                                      <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>To exercise these rights, please contact us at: [Insert contact email]</p>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}> </h3>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}>7. Cookies</h3>
                                      <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>Our website uses cookies to enhance your browsing experience. You can manage your cookie preferences through your browser settings.</p>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}> </h3>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}>8. Changes to This Policy</h3>
                                      <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>We may update this Privacy Policy from time to time. The latest version will always be posted on our website.</p>
                                      <h2 className="font_2 wixui-rich-text__text" style={{ fontSize: "40px" }}> </h2>
                                      <h2 className="font_2 wixui-rich-text__text" style={{ fontSize: "40px" }}>
                                        <span className="color_41 wixui-rich-text__text">Terms of Service</span>
                                      </h2>
                                      <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}> </p>
                                      <p className="font_8 wixui-rich-text__text" style={{ fontSize: "34px" }}>
                                        <span className="wixui-rich-text__text" style={{ fontSize: "34px" }}>1. Acceptance of Terms</span>
                                      </p>
                                      <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>By accessing or using any part of our website or services, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.</p>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}>
                                        <span className="wixGuard wixui-rich-text__text">​</span>
                                      </h3>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}>2. Services</h3>
                                      <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>R &amp; J Group Ltd provides software products and related services. The use of our services is subject to these terms and any applicable agreements you may enter into with us.</p>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}> </h3>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}>3. User Responsibilities</h3>
                                      <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>You agree to:</p>
                                      <ul className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>
                                        <li className="wixui-rich-text__text">
                                          <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>Use our services lawfully and responsibly</p>
                                        </li>
                                        <li className="wixui-rich-text__text">
                                          <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>Not engage in harmful or illegal activities</p>
                                        </li>
                                        <li className="wixui-rich-text__text">
                                          <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>Provide accurate information when requested</p>
                                        </li>
                                      </ul>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}> </h3>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}>4. Intellectual Property</h3>
                                      <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>All content, code, trademarks, and intellectual property on this website are owned by or licensed to R &amp; J Group Ltd. You may not reproduce or redistribute any part without our prior written consent.</p>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}> </h3>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}>5. Limitation of Liability</h3>
                                      <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>R &amp; J Group Ltd will not be liable for:</p>
                                      <ul className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>
                                        <li className="wixui-rich-text__text">
                                          <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>Any indirect or consequential losses</p>
                                        </li>
                                        <li className="wixui-rich-text__text">
                                          <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>Loss of data, revenue, or profits arising from the use of our services</p>
                                        </li>
                                      </ul>
                                      <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>We make every effort to ensure reliability, but we do not guarantee that our services will be error-free or uninterrupted.</p>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}> </h3>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}>6. Termination</h3>
                                      <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>We reserve the right to suspend or terminate your access to our services if you violate these terms or use the service in a harmful manner.</p>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}> </h3>
                                      <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "38px" }}>7. Governing Law</h3>
                                      <p className="font_8 wixui-rich-text__text" style={{ fontSize: "16px" }}>These terms are governed by the laws of England and Wales. Any disputes shall be subject to the exclusive jurisdiction of the courts of England.</p>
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
                            <li className="itemDepth02233374943__itemWrapper" aria-current="true">
                              <div className="itemShared2352141355__rootContainer">
                                <a className="itemDepth02233374943__root itemDepth02233374943--isCurrentPage StylableHorizontalMenu3372578893__menuItem itemShared2352141355__menuItem" href="#" tabIndex={0} target="_self">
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
            <div className="_7xVID" id="pageBackground_zzor9">
              <div className="QG9w8P" id="bgLayers_pageBackground_zzor9">
                <div className="LNYVZi ayCf9D" />
                <div className="ROWgFb" id="bgMedia_pageBackground_zzor9" />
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
                                    <li className="FWN1UT GrMktH WIf5uD">
                                      <div className="keDKhi">
                                        <span className="j945c8">
                                          <a className="G7GdaI" href="/contact-3" target="_self">Contact</a>
                                        </span>
                                      </div>
                                    </li>
                                    <li className="FWN1UT GrMktH WIf5uD jqR3kU" aria-current="page">
                                      <div className="keDKhi">
                                        <span className="j945c8">
                                          <a className="G7GdaI" href="#" target="_self">Privacy and Terms</a>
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
                  <div className="i0StQr theme-vars" id="zzor9">
                    <div className="pTvOx2" />
                    <div className="JJb9Mt">
                      <div className="wH18kY" id="Containerzzor9">
                        <div data-mesh-id="Containerzzor9inlineContent" className="">
                          <div data-mesh-id="Containerzzor9inlineContent-gridContainer">
                            <section className="Le88gL" id="comp-ma8pyf5a" tabIndex={-1}>
                              <div className="QG9w8P" id="bgLayers_comp-ma8pyf5a">
                                <div className="LNYVZi ayCf9D" />
                                <div className="ROWgFb" id="bgMedia_comp-ma8pyf5a" />
                              </div>
                              <div data-mesh-id="comp-ma8pyf5ainlineContent" className="">
                                <div data-mesh-id="comp-ma8pyf5ainlineContent-gridContainer">
                                  <div className="N8MGzv _v6ohL AWXfZq PO9MfV" id="comp-maa9pook">
                                    <h2 className="font_2 wixui-rich-text__text" style={{ fontSize: "28px" }}>
                                      <span className="color_41 wixui-rich-text__text">Privacy Policy</span>
                                    </h2>
                                    <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}><br className="wixui-rich-text__text" />
      Company: R &amp; J Group Ltd<br className="wixui-rich-text__text" />
      Registered in England and Wales</p>
                                    <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>
                                      <span className="wixGuard wixui-rich-text__text">​</span>
                                    </p>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}>1. Introduction</h3>
                                    <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>At R &amp; J Group Ltd, we are committed to protecting your privacy and handling your data transparently and securely. This Privacy Policy outlines how we collect, use, store, and protect your personal information in accordance with the UK General Data Protection Regulation (UK GDPR) and the Data Protection Act 2018.</p>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}> </h3>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}>2. Information We Collect</h3>
                                    <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>We may collect and process the following types of personal data:</p>
                                    <ul className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>
                                      <li className="wixui-rich-text__text">
                                        <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>Name, email address, and contact details</p>
                                      </li>
                                      <li className="wixui-rich-text__text">
                                        <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>Company or job information</p>
                                      </li>
                                      <li className="wixui-rich-text__text">
                                        <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>Usage data (e.g., website visits, IP address, browser type)</p>
                                      </li>
                                      <li className="wixui-rich-text__text">
                                        <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>Any other information you voluntarily provide through our website or services</p>
                                      </li>
                                    </ul>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}> </h3>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}>3. How We Use Your Information</h3>
                                    <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>We use your personal data to:</p>
                                    <ul className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>
                                      <li className="wixui-rich-text__text">
                                        <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>Provide and manage our products and services</p>
                                      </li>
                                      <li className="wixui-rich-text__text">
                                        <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>Communicate with you, including responding to inquiries</p>
                                      </li>
                                      <li className="wixui-rich-text__text">
                                        <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>Improve our website and services</p>
                                      </li>
                                      <li className="wixui-rich-text__text">
                                        <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>Comply with legal obligations</p>
                                      </li>
                                    </ul>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}> </h3>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}>4. Data Sharing</h3>
                                    <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>We do not sell your personal data. We may share it with:</p>
                                    <ul className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>
                                      <li className="wixui-rich-text__text">
                                        <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>Trusted third-party service providers who help us operate our business</p>
                                      </li>
                                      <li className="wixui-rich-text__text">
                                        <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>Authorities when required by law or regulation</p>
                                      </li>
                                    </ul>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}> </h3>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}>5. Data Retention</h3>
                                    <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>We only keep your data for as long as necessary to fulfill the purposes outlined in this policy or to comply with legal obligations.</p>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}> </h3>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}>6. Your Rights</h3>
                                    <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>You have the right to:</p>
                                    <ul className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>
                                      <li className="wixui-rich-text__text">
                                        <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>Access the personal data we hold about you</p>
                                      </li>
                                      <li className="wixui-rich-text__text">
                                        <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>Request correction or deletion of your data</p>
                                      </li>
                                      <li className="wixui-rich-text__text">
                                        <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>Object to or restrict processing</p>
                                      </li>
                                      <li className="wixui-rich-text__text">
                                        <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>Withdraw consent at any time</p>
                                      </li>
                                    </ul>
                                    <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>To exercise these rights, please contact us at: [Insert contact email]</p>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}> </h3>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}>7. Cookies</h3>
                                    <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>Our website uses cookies to enhance your browsing experience. You can manage your cookie preferences through your browser settings.</p>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}> </h3>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}>8. Changes to This Policy</h3>
                                    <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>We may update this Privacy Policy from time to time. The latest version will always be posted on our website.</p>
                                    <h2 className="font_2 wixui-rich-text__text" style={{ fontSize: "28px" }}> </h2>
                                    <h2 className="font_2 wixui-rich-text__text" style={{ fontSize: "28px" }}>
                                      <span className="color_41 wixui-rich-text__text">Terms of Service</span>
                                    </h2>
                                    <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}> </p>
                                    <p className="font_8 wixui-rich-text__text" style={{ fontSize: "26px" }}>
                                      <span className="wixui-rich-text__text" style={{ fontSize: "26px" }}>1. Acceptance of Terms</span>
                                    </p>
                                    <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>By accessing or using any part of our website or services, you agree to be bound by these Terms of Service. If you do not agree, please do not use our services.</p>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}>
                                      <span className="wixGuard wixui-rich-text__text">​</span>
                                    </h3>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}>2. Services</h3>
                                    <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>R &amp; J Group Ltd provides software products and related services. The use of our services is subject to these terms and any applicable agreements you may enter into with us.</p>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}> </h3>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}>3. User Responsibilities</h3>
                                    <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>You agree to:</p>
                                    <ul className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>
                                      <li className="wixui-rich-text__text">
                                        <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>Use our services lawfully and responsibly</p>
                                      </li>
                                      <li className="wixui-rich-text__text">
                                        <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>Not engage in harmful or illegal activities</p>
                                      </li>
                                      <li className="wixui-rich-text__text">
                                        <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>Provide accurate information when requested</p>
                                      </li>
                                    </ul>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}> </h3>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}>4. Intellectual Property</h3>
                                    <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>All content, code, trademarks, and intellectual property on this website are owned by or licensed to R &amp; J Group Ltd. You may not reproduce or redistribute any part without our prior written consent.</p>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}> </h3>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}>5. Limitation of Liability</h3>
                                    <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>R &amp; J Group Ltd will not be liable for:</p>
                                    <ul className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>
                                      <li className="wixui-rich-text__text">
                                        <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>Any indirect or consequential losses</p>
                                      </li>
                                      <li className="wixui-rich-text__text">
                                        <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>Loss of data, revenue, or profits arising from the use of our services</p>
                                      </li>
                                    </ul>
                                    <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>We make every effort to ensure reliability, but we do not guarantee that our services will be error-free or uninterrupted.</p>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}> </h3>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}>6. Termination</h3>
                                    <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>We reserve the right to suspend or terminate your access to our services if you violate these terms or use the service in a harmful manner.</p>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}> </h3>
                                    <h3 className="font_3 wixui-rich-text__text" style={{ fontSize: "28px" }}>7. Governing Law</h3>
                                    <p className="font_8 wixui-rich-text__text" style={{ fontSize: "15px" }}>These terms are governed by the laws of England and Wales. Any disputes shall be subject to the exclusive jurisdiction of the courts of England.</p>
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

