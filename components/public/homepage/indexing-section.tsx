'use client'

import Image from "next/image"

export function IndexingSection() {
    return (
        <section className="py-12 bg-white border-t border-gray-200">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-8">
                    Indexed & Abstracted In
                </p>
                <div className="flex flex-wrap justify-center items-center gap-12 opacity-60 grayscale hover:grayscale-0 transition-all duration-500">
                    {/* Placeholders for Indexing Logos - Using text for now as per instructions */}
                    <div className="text-xl font-bold text-gray-400 flex items-center gap-2">
                        Directory of Open Access Journals (DOAJ)
                    </div>
                    <div className="text-xl font-bold text-gray-400 flex items-center gap-2">
                        Google Scholar
                    </div>
                    <div className="text-xl font-bold text-gray-400 flex items-center gap-2">
                        African Journals Online (AJOL)
                    </div>
                    <div className="text-xl font-bold text-gray-400 flex items-center gap-2">
                        EBSCO Host
                    </div>
                </div>
            </div>
        </section>
    )
}
