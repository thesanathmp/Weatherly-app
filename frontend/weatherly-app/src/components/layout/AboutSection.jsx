import { useRef, useEffect } from "react";

const AboutSection = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("opacity-100", "translate-y-0");
                        entry.target.classList.remove("opacity-0", "translate-y-10");
                    }
                });
            },
            { threshold: 0.1 }
        );

        const children = containerRef.current?.children;
        if (children) {
            Array.from(children).forEach((child) => observer.observe(child));
        }

        return () => observer.disconnect();
    }, []);

    return (
        <section id="about-section" className="py-20 bg-white/50 backdrop-blur-sm mt-16 rounded-3xl shadow-xl mx-4 lg:mx-auto max-w-6xl relative overflow-hidden">
            {/* Background decorations */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100 rounded-full blur-3xl -z-10 opacity-60"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-100 rounded-full blur-3xl -z-10 opacity-60"></div>

            <div ref={containerRef} className="container mx-auto px-6 md:px-12">
                {/* Header */}
                <div className="text-center mb-16 opacity-0 translate-y-10 transition-all duration-1000 ease-out">
                    <span className="text-sm font-bold tracking-wider text-blue-600 uppercase mb-2 block">
                        About The App
                    </span>
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 font-display">
                        Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Weatherly?</span>
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        We combine precise meteorological data with stunning design to bring you the most enjoyable weather forecasting experience available.
                    </p>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 opacity-0 translate-y-10 transition-all duration-1000 delay-300 ease-out">
                    {/* Feature 1 */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group">
                        <div className="w-16 h-16 bg-blue-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-100 transition-colors duration-300">
                            <span className="text-3xl">🎯</span>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Hyper-Accurate</h3>
                        <p className="text-gray-600 leading-relaxed">
                            Real-time data sourced from top global meteorological stations ensures you're never caught off guard by the elements.
                        </p>
                    </div>

                    {/* Feature 2 */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group">
                        <div className="w-16 h-16 bg-purple-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-purple-100 transition-colors duration-300">
                            <span className="text-3xl">🌍</span>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Global Coverage</h3>
                        <p className="text-gray-600 leading-relaxed">
                            From bustling metropolises to remote islands, access detailed weather reports for any location on Earth with a single click.
                        </p>
                    </div>

                    {/* Feature 3 */}
                    <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group">
                        <div className="w-16 h-16 bg-pink-50 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-pink-100 transition-colors duration-300">
                            <span className="text-3xl">⚡</span>
                        </div>
                        <h3 className="text-2xl font-bold text-gray-900 mb-4">Lightning Fast</h3>
                        <p className="text-gray-600 leading-relaxed">
                            Optimized performance delivers instant results. Automatically detects your location for immediate local forecasts.
                        </p>
                    </div>
                </div>

                {/* Developer Note */}
                <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-10 md:p-16 text-white text-center relative overflow-hidden opacity-0 translate-y-10 transition-all duration-1000 delay-500 ease-out shadow-2xl">
                    {/* Decorative circles */}
                    <div className="absolute top-0 left-0 w-32 h-32 bg-white/5 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2"></div>
                    <div className="absolute bottom-0 right-0 w-40 h-40 bg-blue-500/10 rounded-full blur-2xl translate-x-1/3 translate-y-1/3"></div>

                    <h3 className="text-3xl font-bold mb-6 relative z-10">Crafted with Passion</h3>
                    <p className="text-gray-300 text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed relative z-10">
                        "Weatherly was built to show that functional tools don't have to be boring. Every pixel, animation, and interaction is designed to make checking the weather a small moment of joy in your day."
                    </p>

                    <div className="inline-flex items-center gap-4 bg-white/10 px-6 py-3 rounded-full backdrop-blur-sm border border-white/10 hover:bg-white/15 transition-colors duration-300 cursor-default">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-sm font-bold shadow-lg">
                            SP
                        </div>
                        <div className="text-left">
                            <p className="text-sm font-medium text-white">Sanath M Poojari</p>
                            <p className="text-xs text-blue-200">Developer</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AboutSection;
