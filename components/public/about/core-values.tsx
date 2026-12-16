<section className="py-20 bg-mubas-neutral/50">
    <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
            <h2 className="text-3xl lg:text-4xl font-bold mb-2 tracking-tight" style={{ color: "#25215d" }}>
                Our Core Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Principles that guide our work and define our identity
            </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            <Card className="border gap-4 border-white bg-white hover:border-gray-300 transition-colors">
                <CardHeader className="">
                    <div className="w-12 h-12 flex items-center justify-center mb-4" style={{ backgroundColor: "#25215d" }}>
                        <BookOpen className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-lg font-bold" style={{ color: "#25215d" }}>
                        Academic Excellence
                    </CardTitle>
                </CardHeader>
                <CardContent className="">
                    <p className="text-gray-600 text-sm leading-relaxed">
                        We maintain the highest standards of scholarly rigor and intellectual integrity in all our publications.
                    </p>
                </CardContent>
            </Card>

            <Card className="border gap-4 border-white bg-white hover:border-gray-300 transition-colors">
                <CardHeader className="">
                    <div className="w-12 h-12 flex items-center justify-center mb-4" style={{ backgroundColor: "#1782c5" }}>
                        <Zap className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-lg font-bold" style={{ color: "#25215d" }}>
                        Open Access
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-gray-600 text-sm leading-relaxed">
                        All research is freely available to readers worldwide, advancing the democratization of knowledge.
                    </p>
                </CardContent>
            </Card>

            <Card className="border gap-4 border-white bg-white hover:border-gray-300 transition-colors">
                <CardHeader className="">
                    <div className="w-12 h-12 flex items-center justify-center mb-4" style={{ backgroundColor: "#edd899" }}>
                        <Users className="h-6 w-6" style={{ color: "#25215d" }} />
                    </div>
                    <CardTitle className="text-lg font-bold" style={{ color: "#25215d" }}>
                        Diversity & Inclusion
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-gray-600 text-sm leading-relaxed">
                        We celebrate diverse perspectives from scholars and practitioners around the world.
                    </p>
                </CardContent>
            </Card>

            <Card className="border gap-4 border-white bg-white hover:border-gray-300 transition-colors">
                <CardHeader className="">
                    <div className="w-12 h-12 flex items-center justify-center mb-4" style={{ backgroundColor: "#1782c5" }}>
                        <Shield className="h-6 w-6 text-white" />
                    </div>
                    <CardTitle className="text-lg font-bold" style={{ color: "#25215d" }}>
                        Ethical Integrity
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-gray-600 text-sm leading-relaxed">
                        We uphold the highest ethical standards in research conduct and publication practices.
                    </p>
                </CardContent>
            </Card>
        </div>
    </div>
</section>