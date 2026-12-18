import { RegisterForm } from "@/components/auth/register-form"
import { Card, CardContent } from "@/components/ui/card"
import { FileText, Clock, Shield } from "@/components/ui/icons"
import Link from "next/link"
import { JournalLogo as Logo } from "@/components/shared/journal-logo"
import { MjasiLogo } from "@/components/shared/mjasi-logo"
import { JournalIdentity } from "@/components/shared/journal-identity"
import { SITE_CONFIG } from "@/lib/constants"

export const metadata = {
  title: "Register - MJASI",
  description: "Create your MJASI account",
}

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-1 flex">
        {/* Left Panel - Brand & Features */}
        <div
          className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 text-white relative overflow-hidden"
          style={{ backgroundColor: "#25215d" }}
        >
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-0 right-0 w-64 h-64 border-2 border-white transform rotate-45 translate-x-32 -translate-y-32"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 border border-white transform rotate-12 -translate-x-48 translate-y-48"></div>
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-16">
              <MjasiLogo type="brandmark" color="white" width={32} alt="MJASI" />
              <span className="text-sm font-semibold tracking-widest uppercase">
                MJASI PORTAL
              </span>
            </div>

            <div className="space-y-8 max-w-lg">
              <div>
                <h1 className="text-2xl lg:text-4xl font-bold leading-tight mb-4">
                  Join the{" "}
                  <span style={{ color: "#edd899" }}>MJASI</span> community
                </h1>
                <p className="text-gray-300 leading-relaxed">
                  Create your account to submit manuscripts, collaborate with peers,
                  and stay updated throughout the review process.
                </p>
              </div>

              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 border border-white/10 bg-white/5">
                  <FileText
                    className="h-6 w-6 flex-shrink-0 mt-0.5"
                    style={{ color: "#1782c5" }}
                  />
                  <div>
                    <h3 className="font-semibold text-white mb-1">
                      Streamlined Submissions
                    </h3>
                    <p className="text-sm text-gray-300">
                      Submit and manage your manuscripts from a single, unified portal.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 border border-white/10 bg-white/5">
                  <Clock
                    className="h-6 w-6 flex-shrink-0 mt-0.5"
                    style={{ color: "#edd899" }}
                  />
                  <div>
                    <h3 className="font-semibold text-white mb-1">
                      Real-time Tracking
                    </h3>
                    <p className="text-sm text-gray-300">
                      Monitor the progress of your submissions at every review stage.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 border border-white/10 bg-white/5">
                  <Shield
                    className="h-6 w-6 flex-shrink-0 mt-0.5"
                    style={{ color: "#1782c5" }}
                  />
                  <div>
                    <h3 className="font-semibold text-white mb-1">
                      Secure & Reliable
                    </h3>
                    <p className="text-sm text-gray-300">
                      Your academic work is protected with enterprise-grade security.
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10">
                <JournalIdentity variant="dark" showPublisher />
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Register Form */}
        <div className="flex-1 flex items-center justify-center p-8 bg-gray-100">
          <div className="w-full max-w-md">
            {/* Header */}
            <div className="flex flex-row w-full p-3 mr-auto bg-gradient-to-r from-white via-white via-white to-white lg:to-transparent">
              <div className="w-fit p-5 bg-white">
                <div className="">
                  <Logo
                    brandName="mjasi"
                    type="brandmark"
                    variant="main"
                    format="svg"
                    width={180}
                    height={40}
                    alt="MJASI logo"
                    className="flex h-10 w-10"
                    priority
                  />
                </div>
              </div>
              <div className="flex flex-col h-fit my-auto py-4">
                <h1 className="text-lg text-mubas-dark-blue leading-[100%] font-bold">
                  Create Account
                </h1>
                <p className="text-gray-500 text-sm">
                  to with the Journal
                </p>
              </div>

            </div>

            {/* Register Card */}
            <Card className="w-full bg-white border-none py-10 px-6">
              <CardContent>
                <RegisterForm />

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="mt-2 text-center">
                    <p className="text-sm text-gray-600">
                      Already have an account?{" "}
                      <Link
                        href="/auth/login"
                        className="font-semibold hover:underline"
                        style={{ color: "#25215d" }}
                      >
                        Sign in here
                      </Link>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <p className="mt-4 text-center text-[11px] leading-relaxed text-gray-500 lg:hidden">
              {SITE_CONFIG.PUBLISHER_STATEMENT}
            </p>
          </div>
        </div>
      </main>
    </div>
  )
}
