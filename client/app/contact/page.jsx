"use client";

import Image from "next/image";
import Link from "next/link";
import FooterMeta from "../components/FooterMeta";
import NavBar from "../components/Navbar";
import { SideOrnament } from "../components/Ornament";

export default function ContactPage() {
  const contactHeroImg = "/images/contact-hero.jpg";
  const img1 = "/images/contactImages/contact-image-1.jpg";
  const img2 = "/images/contactImages/contact-image-2.jpg";
  const img3 = "/images/contactImages/contact-image-3.jpg";
  const img4 = "/images/contactImages/contact-image-4.jpg";
  const mapImg = "/images/contactImages/map.jpg";

  return (
    <main className="min-h-screen w-full bg-black text-[#EFE7D2]">
      <div className="px-4 py-6 lg:px-8 lg:py-8">
        <section className="grid min-h-[calc(100vh-64px)] gap-6 lg:grid-cols-[50%_45%]">
          {/* LEFT HERO */}
          <section className="relative h-[55vh] w-full overflow-hidden rounded-2xl border border-[#EFE7D21A] lg:h-auto">
            <Image
              src={contactHeroImg}
              alt="Contact hero"
              fill
              priority
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/15 to-black/55" />

            <NavBar />

            <div className="absolute bottom-5 left-4 right-4 sm:bottom-6 sm:left-6">
              <h1 className="text-[2.65rem] font-light tracking-[0.18em] sm:text-[64px] lg:text-[72px]">
                CONTACT
              </h1>
            </div>
          </section>

          {/* RIGHT SIDE */}
          <section className="flex w-full flex-col">
            <div
              className="rounded-2xl border border-[#EFE7D21A] bg-[#0a0a0a] p-6"
              style={{ height: "-webkit-fill-available" }}
            >
              <div className="grid gap-4">
              {/* TOP SECTION */}
              <div className="grid gap-4 lg:grid-cols-2">
                {/* OPENING HOURS */}
                <div className="rounded-2xl border border-[#EFE7D21A] bg-[#0b0b0b] px-5 py-5">
                  <div className="text-center">
                    <div className="flex flex-wrap items-center justify-center gap-3 text-[10px] tracking-[0.35em] text-[#EFE7D2]/70">
                      <SideOrnament
                        direction="left"
                        diamondClassName="border-[#EFE7D21A]"
                        lineClassName="bg-[#EFE7D21A]"
                        lineWidthClassName="w-6"
                      />
                      <span>OPENING HOURS</span>
                      <SideOrnament
                        direction="right"
                        diamondClassName="border-[#EFE7D21A]"
                        lineClassName="bg-[#EFE7D21A]"
                        lineWidthClassName="w-6"
                      />
                    </div>
                  </div>

                  <div className="mt-4 space-y-4 text-[10px] tracking-[0.18em] text-[#EFE7D2]/55 sm:space-y-[25px] sm:tracking-[0.25em]">
                    {[
                      "Monday",
                      "Tuesday",
                      "Wednesday",
                      "Thursday",
                      "Friday",
                      "Saturday & Sunday",
                    ].map((day) => (
                      <div
                        key={day}
                        className="grid grid-cols-1 gap-1 sm:flex sm:items-center sm:justify-between sm:gap-5"
                      >
                        <span>{day}</span>

                        <span className="hidden text-[#EFE7D226] sm:mx-2 sm:block sm:flex-1 sm:overflow-hidden sm:whitespace-nowrap">
                          ........................
                        </span>

                        <span>16:00 - 22:30</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* IMAGES */}
                <div className="grid grid-cols-2 gap-4">
                  {[img1, img2, img3, img4].map((img, i) => (
                    <div
                      key={i}
                      className="relative h-[150px] overflow-hidden rounded-2xl border border-[#EFE7D21A]"
                    >
                      <Image
                        src={img}
                        alt={`Image ${i + 1}`}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ))}
                </div>
              </div>

              {/* MAP + CONTACT */}
              <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
                <div className="relative h-[220px] overflow-hidden rounded-2xl border border-[#EFE7D21A] lg:h-auto">
                  <Image src={mapImg} alt="Map" fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  <Link
                    href="https://www.google.com/maps/search/?api=1&query=23+Greenfield+Avenue+Prague+120+00"
                    target="_blank"
                    rel="noreferrer"
                    className="absolute bottom-3 right-0 flex max-w-[calc(100%-12px)] items-center gap-3 bg-black/90 px-4 py-0 pl-5 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#EFE7D2] sm:gap-4 sm:pl-7 sm:text-[11px] sm:tracking-widest"
                    style={{ height: "44px", borderRadius: "44px 0 0 44px" }}
                  >
                    <span className="truncate">SHOW ROUTE</span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[#EFE7D2]/50 sm:h-8 sm:w-8">
                      →
                    </span>
                  </Link>
                </div>

                <div className="rounded-2xl border border-[#EFE7D21A] bg-[#0b0b0b] px-6 py-6">
                  <div className="text-center">
                    <p className="text-[10px] tracking-[0.35em] text-[#EFE7D2]/70">
                      GET IN TOUCH
                    </p>
                  </div>

                  <div className="mt-5 space-y-4 text-[10px] tracking-[0.24em] text-[#EFE7D2]/55 sm:tracking-[0.3em]">
                    {/* ADDRESS */}
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <span>ADDRESS</span>
                      <span className="break-words text-left sm:max-w-[65%] sm:text-right">
                        23 Greenfield Avenue, Prague 120 00
                      </span>
                    </div>

                    {/* PHONE */}
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <span>PHONE</span>
                      <span className="text-left sm:text-right">+420 555 86</span>
                    </div>

                    {/* EMAIL */}
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <span>EMAIL</span>
                      <span className="break-all text-left sm:text-right">
                        contact@qitchen.co
                      </span>
                    </div>

                    {/* FOLLOW */}
                    <div className="flex flex-col items-center gap-3 pt-2">
                      <span className="text-[10px] tracking-[0.35em] text-[#EFE7D2]/70">
                        FOLLOW
                      </span>

                      <div className="flex items-center justify-center gap-4">
                        {/* Facebook */}
                        <a
                          href="#"
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#EFE7D21A] hover:bg-white/10 transition"
                        >
                          <svg
                            width="15"
                            height="15"
                            viewBox="0 0 15 15"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M14.3438 7.17188C14.3438 5.75342 13.9231 4.36681 13.1351 3.1874C12.347 2.00799 11.2269 1.08875 9.91644 0.54593C8.60595 0.00310734 7.16392 -0.13892 5.77271 0.137809C4.38151 0.414537 3.1036 1.09759 2.1006 2.1006C1.09759 3.1036 0.414537 4.38151 0.137809 5.77271C-0.13892 7.16392 0.00310734 8.60595 0.54593 9.91644C1.08875 11.2269 2.00799 12.347 3.1874 13.1351C4.36681 13.9231 5.75342 14.3438 7.17188 14.3438C9.07341 14.3419 10.8965 13.5857 12.2411 12.2411C13.5857 10.8965 14.3419 9.07341 14.3438 7.17188ZM7.59375 13.4859V8.71875H9.42188C9.53377 8.71875 9.64107 8.67431 9.72019 8.59519C9.79931 8.51607 9.84375 8.40877 9.84375 8.29688C9.84375 8.18499 9.79931 8.07768 9.72019 7.99857C9.64107 7.91945 9.53377 7.875 9.42188 7.875H7.59375V6.04688C7.5956 5.71178 7.72953 5.39094 7.96649 5.15399C8.20344 4.91703 8.52428 4.7831 8.85938 4.78125H9.98438C10.0963 4.78125 10.2036 4.73681 10.2827 4.65769C10.3618 4.57857 10.4063 4.47127 10.4063 4.35938C10.4063 4.24749 10.3618 4.14018 10.2827 4.06107C10.2036 3.98195 10.0963 3.9375 9.98438 3.9375H8.85938C8.30051 3.93936 7.76506 4.16219 7.36987 4.55737C6.97469 4.95256 6.75186 5.48801 6.75 6.04688V7.875H4.92188C4.80999 7.875 4.70268 7.91945 4.62357 7.99857C4.54445 8.07768 4.5 8.18499 4.5 8.29688C4.5 8.40877 4.54445 8.51607 4.62357 8.59519C4.70268 8.67431 4.80999 8.71875 4.92188 8.71875H6.75V13.4859C5.11188 13.3765 3.58041 12.6347 2.47901 11.4171C1.37762 10.1996 0.792517 8.6017 0.847274 6.96084C0.90203 5.31997 1.59236 3.76462 2.77247 2.62323C3.95258 1.48184 5.5301 0.843769 7.17188 0.843769C8.81366 0.843769 10.3912 1.48184 11.5713 2.62323C12.7514 3.76462 13.4417 5.31997 13.4965 6.96084C13.5512 8.6017 12.9661 10.1996 11.8647 11.4171C10.7633 12.6347 9.23188 13.3765 7.59375 13.4859Z"
                              fill="#EFE7D2"
                            />
                          </svg>
                        </a>

                        {/* Instagram */}
                        <a
                          href="#"
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#EFE7D21A] hover:bg-white/10 transition"
                        >
                          <svg
                            width="15"
                            height="15"
                            viewBox="0 0 15 15"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M14.3438 7.17188C14.3438 5.75342 13.9231 4.36681 13.1351 3.1874C12.347 2.00799 11.2269 1.08875 9.91644 0.54593C8.60595 0.00310734 7.16392 -0.13892 5.77271 0.137809C4.38151 0.414537 3.1036 1.09759 2.1006 2.1006C1.09759 3.1036 0.414537 4.38151 0.137809 5.77271C-0.13892 7.16392 0.00310734 8.60595 0.54593 9.91644C1.08875 11.2269 2.00799 12.347 3.1874 13.1351C4.36681 13.9231 5.75342 14.3438 7.17188 14.3438C9.07341 14.3419 10.8965 13.5857 12.2411 12.2411C13.5857 10.8965 14.3419 9.07341 14.3438 7.17188ZM7.59375 13.4859V8.71875H9.42188C9.53377 8.71875 9.64107 8.67431 9.72019 8.59519C9.79931 8.51607 9.84375 8.40877 9.84375 8.29688C9.84375 8.18499 9.79931 8.07768 9.72019 7.99857C9.64107 7.91945 9.53377 7.875 9.42188 7.875H7.59375V6.04688C7.5956 5.71178 7.72953 5.39094 7.96649 5.15399C8.20344 4.91703 8.52428 4.7831 8.85938 4.78125H9.98438C10.0963 4.78125 10.2036 4.73681 10.2827 4.65769C10.3618 4.57857 10.4063 4.47127 10.4063 4.35938C10.4063 4.24749 10.3618 4.14018 10.2827 4.06107C10.2036 3.98195 10.0963 3.9375 9.98438 3.9375H8.85938C8.30051 3.93936 7.76506 4.16219 7.36987 4.55737C6.97469 4.95256 6.75186 5.48801 6.75 6.04688V7.875H4.92188C4.80999 7.875 4.70268 7.91945 4.62357 7.99857C4.54445 8.07768 4.5 8.18499 4.5 8.29688C4.5 8.40877 4.54445 8.51607 4.62357 8.59519C4.70268 8.67431 4.80999 8.71875 4.92188 8.71875H6.75V13.4859C5.11188 13.3765 3.58041 12.6347 2.47901 11.4171C1.37762 10.1996 0.792517 8.6017 0.847274 6.96084C0.90203 5.31997 1.59236 3.76462 2.77247 2.62323C3.95258 1.48184 5.5301 0.843769 7.17188 0.843769C8.81366 0.843769 10.3912 1.48184 11.5713 2.62323C12.7514 3.76462 13.4417 5.31997 13.4965 6.96084C13.5512 8.6017 12.9661 10.1996 11.8647 11.4171C10.7633 12.6347 9.23188 13.3765 7.59375 13.4859Z"
                              fill="#EFE7D2"
                            />
                          </svg>
                        </a>

                        {/* Twitter */}
                        <a
                          href="#"
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-[#EFE7D21A] hover:bg-white/10 transition"
                        >
                          <svg
                            width="16"
                            height="14"
                            viewBox="0 0 16 14"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              d="M15.051 1.94769C15.0192 1.87113 14.9656 1.80562 14.8968 1.75936C14.8281 1.71309 14.7472 1.68811 14.6643 1.68753H12.4424C12.1678 1.18313 11.7638 0.760943 11.272 0.464368C10.7802 0.167793 10.2183 0.0075239 9.64398 3.08737e-05C8.78113 -0.00372034 7.95193 0.334498 7.33786 0.940665C6.72378 1.54683 6.37485 2.37158 6.36742 3.23441V3.84612C3.38617 3.13597 0.925232 0.710187 0.897107 0.689093C0.8429 0.635582 0.775218 0.597745 0.701242 0.579597C0.627266 0.561449 0.549757 0.563668 0.476941 0.586018C0.404124 0.608368 0.338717 0.650014 0.28766 0.706538C0.236603 0.763062 0.201802 0.832355 0.18695 0.907062C-0.424769 4.25394 0.5807 6.48988 1.52992 7.77659C2.03336 8.46555 2.65179 9.06257 3.35804 9.54144C2.2682 10.8633 0.475232 11.5524 0.454138 11.5594C0.394233 11.5815 0.340226 11.617 0.296322 11.6634C0.252419 11.7097 0.219802 11.7656 0.201013 11.8266C0.181061 11.8861 0.175122 11.9495 0.183659 12.0116C0.192196 12.0738 0.214979 12.1332 0.250231 12.1852C0.320544 12.2907 1.00961 13.2188 3.41429 13.2188C8.31508 13.2188 12.4143 9.42894 12.808 4.56331L14.9596 2.40472C15.0206 2.34758 15.0622 2.2728 15.0786 2.19086C15.095 2.10891 15.0853 2.02389 15.051 1.94769ZM12.0979 4.07816C12.0247 4.15112 11.982 4.24913 11.9784 4.35237C11.6901 8.85237 7.92836 12.375 3.41429 12.375C2.43695 12.375 1.81117 12.2063 1.43851 12.0375C2.23304 11.6367 3.53383 10.8493 4.32836 9.65394C4.36001 9.60438 4.38131 9.54894 4.39098 9.49094C4.40064 9.43294 4.39848 9.37358 4.38461 9.31644C4.36962 9.25797 4.34245 9.20332 4.30489 9.15606C4.26733 9.10881 4.22022 9.07002 4.16664 9.04222C4.15258 9.04222 3.09789 8.49378 2.18383 7.24222C1.09398 5.75159 0.665075 3.9305 0.904138 1.82816C1.9307 2.70003 4.14554 4.34534 6.71898 4.77425C6.77955 4.78575 6.84192 4.78361 6.90156 4.76798C6.9612 4.75235 7.0166 4.72363 7.06374 4.68389C7.11088 4.64416 7.14858 4.59442 7.17408 4.53829C7.19958 4.48216 7.21225 4.42105 7.21117 4.35941V3.23441C7.21674 2.59722 7.47425 1.98814 7.92745 1.5402C8.38066 1.09227 8.99271 0.841899 9.62992 0.843781C10.0903 0.850429 10.5392 0.98913 10.9231 1.2434C11.307 1.49767 11.6098 1.85682 11.7955 2.27816C11.8276 2.35395 11.8815 2.41849 11.9504 2.46356C12.0193 2.50864 12.1 2.53221 12.1823 2.53128H13.6448L12.0979 4.07816Z"
                              fill="#EFE7D2"
                            />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
            <div className="w-full pt-4">
              <FooterMeta />
            </div>
          </section>
        </section>
      </div>
    </main>
  );
}
