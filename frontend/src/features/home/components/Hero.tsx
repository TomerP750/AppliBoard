import { ArrowRight } from "lucide-react";
import { NavLink } from "react-router-dom";
import appliboardIcon from "../../../assets/appliboard-icon.svg";
import rightSideImage from "../../../assets/HeroImage.jpg";

export function Hero() {
    return (
        <header className="relative min-h-screen overflow-hidden bg-dark-background ">

            {/* Background effects */}
            <div className="absolute inset-0">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(99,102,241,0.15),transparent_55%)]" />
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(16,185,129,0.10),transparent_50%)]" />
                <div className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(to_right,rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:48px_48px]" />
            </div>

            <div className="relative z-10">

                {/* NAVBAR */}
                <div className="w-full h-20 md:h-24 flex items-center justify-between text-white px-6 md:px-10">
                    <h1 className="inline-flex items-center gap-2.5 text-xl md:text-2xl font-semibold tracking-tight">
                        <img src={appliboardIcon} alt="" className="h-8 w-8 md:h-9 md:w-9" />
                        AppliBoard
                    </h1>

                    <NavLink
                        to={"/auth/login"}
                        className="text-sm md:text-base bg-white/5 py-2 px-4 rounded-lg
                        border border-white/10 backdrop-blur-md
                        hover:bg-white/10 hover:border-white/20 transition-all duration-200"
                    >
                        Login
                    </NavLink>
                </div>

                {/* HERO CONTENT */}
                <div className="flex w-full flex-col items-center justify-between gap-10 px-6 pb-10 md:min-h-[calc(100vh-7rem)] md:flex-row md:pl-10 md:pr-0 md:pb-0">
                    <section className="flex min-h-[calc(100vh-6rem)] flex-col items-start justify-center md:min-h-0 md:flex-1">

                        <div className="max-w-3xl">

                            <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight">
                                <span className="bg-linear-to-r from-indigo-400 via-sky-400 to-emerald-400 bg-clip-text text-transparent">
                                    Track your job applications
                                </span>
                                <br />
                                <span className="text-white/90">
                                    with clarity and control
                                </span>
                            </h1>

                            <p className="mt-5 text-white/60 text-sm md:text-base max-w-lg leading-relaxed">
                                Organize applications, follow up on interviews, and stay consistent with your job search in one clean workspace.
                            </p>

                            <div className="mt-7">
                                <NavLink
                                    to="/auth/signup"
                                    className="group inline-flex items-center gap-2 rounded-full bg-linear-to-r from-brand-primary-strong to-sky-600 px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 ring-1 ring-inset ring-white/15 transition-all duration-200 hover:-translate-y-0.5 hover:from-indigo-500 hover:to-sky-500 hover:shadow-xl hover:shadow-sky-500/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-300 focus-visible:ring-offset-2 focus-visible:ring-offset-dark-background active:translate-y-0 md:text-base"
                                >
                                    Get Started
                                    <ArrowRight
                                        size={18}
                                        aria-hidden="true"
                                        className="transition-transform duration-200 group-hover:translate-x-1"
                                    />
                                </NavLink>
                            </div>

                        </div>

                    </section>
                    {/*
                      * Product screenshot that runs off the right edge on desktop: pinned to its top-left corner
                      * (object-left-top), so the sidebar and greeting stay visible and only the far right is cut.
                      */}
                    <div className="relative h-96 w-full shrink-0 md:h-[min(80vh,48rem)] md:w-5/12">
                        {/* Brand-gradient glow behind the screenshot (indigo → sky → emerald, like the headline). */}
                        <div
                            aria-hidden="true"
                            className="absolute -inset-6 rounded-[2rem] bg-linear-to-r from-indigo-500/50 via-sky-400/35 to-emerald-400/30 opacity-70 blur-3xl md:right-0"
                        />
                        <img src={rightSideImage}
                            alt="Hero Image"
                            className="relative h-full w-full rounded-2xl object-cover object-left-top shadow-2xl shadow-black/50 ring-1 ring-white/10 md:rounded-r-none"
                        />
                    </div>

                </div>


            </div>
        </header>
    );
}