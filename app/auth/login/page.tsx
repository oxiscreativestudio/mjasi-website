import { PublicNavbar } from "@/components/layout/public-navbar"
import { PublicFooter } from "@/components/layout/public-footer"
import { LoginForm } from "@/components/auth/login-form"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, Shield, FileText, Clock } from "@/components/ui/icons"
import Link from "next/link"
import { JournalLogo as Logo } from "@/components/shared/journal-logo"
import { MjasiLogo } from "@/components/shared/mjasi-logo"
import { JournalIdentity } from "@/components/shared/journal-identity"
import { SITE_CONFIG } from "@/lib/constants"

export const metadata = {
  title: "Login - MJASI",
  description: "Login to your MJASI account",
}

export default function LoginPage() {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-1 flex">
        {/* Left Panel - Brand & Features */}
        <div
          className="hidden lg:flex lg:w-1/2 flex-col justify-between p-12 text-white relative overflow-hidden"
          style={{ backgroundColor: "#25215d" }}
        >

          <div className="relative z-10 mt-auto">

            <div className="space-y-8 max-w-lg">

              <div className="space-y-6 mt-auto ">
                <div className="flex items-start gap-4 p-4 border border-white/10 bg-white/5">
                  <FileText className="h-6 w-6 flex-shrink-0 mt-0.5" style={{ color: "#1782c5" }} />
                  <div>
                    <h3 className="font-semibold text-white mb-1">Manage Submissions</h3>
                    <p className="text-sm text-gray-300">Track your manuscripts through the entire review process</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 border border-white/10 bg-white/5">
                  <Clock className="h-6 w-6 flex-shrink-0 mt-0.5" style={{ color: "#edd899" }} />
                  <div>
                    <h3 className="font-semibold text-white mb-1">Real-time Updates</h3>
                    <p className="text-sm text-gray-300">Stay informed with instant notifications and status changes</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 border border-white/10 bg-white/5">
                  <Shield className="h-6 w-6 flex-shrink-0 mt-0.5" style={{ color: "#1782c5" }} />
                  <div>
                    <h3 className="font-semibold text-white mb-1">Secure Platform</h3>
                    <p className="text-sm text-gray-300">Enterprise-grade security for your academic work</p>
                  </div>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10">
                <JournalIdentity variant="dark" showPublisher />
              </div>
            </div>
          </div>
        </div>

        {/* Right Panel - Login Form */}
        <div className="flex-1 flex items-center justify-center p-8 bg-gray-100">
          <div className="w-full max-w-md">
            {/* Header */}
            <div className="flex flex-row w-full mr-auto bg-gradient-to-r from-white via-white via-white to-white lg:to-transparent">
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
                <div className="flex items-center justify-center gap-3 mb-4 lg:hidden">
                  <MjasiLogo type="brandmark" color="primary" width={32} alt="MJASI" />
                  <span className="text-sm font-semibold tracking-widest uppercase" style={{ color: "#25215d" }}>
                    MJASI PORTAL
                  </span>
                </div>
              </div>
              <div className="flex flex-col h-fit my-auto py-4 px-2">
                <h1 className="text-xl text-mubas-dark-blue leading-[100%] font-bold">
                  Sign In
                </h1>
                <p className="text-gray-500 text-base">
                  to your MJASI account
                </p>
              </div>

            </div>



            {/* Login Card */}
            <Card className="w-full bg-white border-none py-10 px-6">

              <CardContent className="">
                <LoginForm />

                <div className="mt-6 pt-6 border-t border-gray-200">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>Need assistance?</span>
                    <Link
                      href="/auth/forgot-password"
                      className="font-medium hover:underline"
                      style={{ color: "#1782c5" }}
                    >
                      Reset password
                    </Link>
                  </div>

                  <div className="mt-4">
                    <p className="text-xs text-gray-600">
                      Don't have an account?{" "}
                      <Link
                        href="/auth/register"
                        className="font-semibold hover:underline"
                        style={{ color: "#25215d" }}
                      >
                        Create account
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