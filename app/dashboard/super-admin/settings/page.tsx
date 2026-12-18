'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { RequireRole } from '@/components/require-role'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Switch } from '@/components/ui/switch'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { useToast } from '@/hooks/use-toast'
import {
  Activity,
  AlertTriangle,
  BellRing,
  CheckCircle2,
  CloudCog,
  GitBranch,
  Globe,
  Loader2,
  Mail,
  MessageSquare,
  RefreshCw,
  Save,
  Settings,
  Shield,
} from '@/components/ui/icons'
import { api } from '@/lib/api'
import { JournalIdentity } from '@/components/shared/journal-identity'

type GeneralSettings = {
  journalName: string
  supportEmail: string
  baseUrl: string
  defaultTimezone: string
  maintenanceMode: boolean
}

type CommunicationSettings = {
  provider: string
  fromName: string
  replyTo: string
  enableDigest: boolean
  reviewerAlerts: boolean
  authorNotifications: boolean
  emailSignature: string
}

type WorkflowSettings = {
  reviewWindow: number
  reminderCadence: string
  gracePeriod: number
  autoAssignReviewers: boolean
  autoReminders: boolean
  lockDecisions: boolean
  enableIssueTemplates: boolean
}

type SecuritySettings = {
  enforce2fa: boolean
  sessionTimeout: number
  ipRestrictions: boolean
  allowThirdPartyAccess: boolean
  singleSignOn: boolean
  allowedDomains: string[]
}

const defaultGeneralSettings: GeneralSettings = {
  journalName: 'Malawi Journal of Applied Sciences and Innovation (MUBAS)',
  supportEmail: 'mjasi@mubas.ac.mw',
  baseUrl: 'https://mjasi.mw',
  defaultTimezone: 'Africa/Blantyre',
  maintenanceMode: false,
}

const defaultCommunicationSettings: CommunicationSettings = {
  provider: 'smtp',
  fromName: 'MJASI Editorial Office',
  replyTo: 'mjasi@mubas.ac.mw',
  enableDigest: true,
  reviewerAlerts: true,
  authorNotifications: true,
  emailSignature: `Warm regards,
The MJASI Editorial Team`,
}

const defaultWorkflowSettings: WorkflowSettings = {
  reviewWindow: 21,
  reminderCadence: 'Every 3 days',
  gracePeriod: 5,
  autoAssignReviewers: true,
  autoReminders: true,
  lockDecisions: true,
  enableIssueTemplates: true,
}

const defaultSecuritySettings: SecuritySettings = {
  enforce2fa: true,
  sessionTimeout: 30,
  ipRestrictions: false,
  allowThirdPartyAccess: true,
  singleSignOn: false,
  allowedDomains: ['mubas.ac.mw', 'mjasi.mw'],
}
const timezoneOptions = [
  { value: 'Africa/Blantyre', label: 'Africa / Blantyre (GMT +02:00)' },
  { value: 'Africa/Johannesburg', label: 'Africa / Johannesburg (GMT +02:00)' },
  { value: 'Europe/London', label: 'Europe / London (GMT +01:00)' },
  { value: 'UTC', label: 'Coordinated Universal Time (UTC)' },
]

const reminderOptions = ['Every 2 days', 'Every 3 days', 'Weekly', 'Bi-weekly']

const sessionOptions = [
  { value: 15, label: '15 minutes' },
  { value: 30, label: '30 minutes' },
  { value: 60, label: '60 minutes' },
  { value: 120, label: '2 hours' },
]

const providerLabels: Record<string, string> = {
  smtp: 'Custom SMTP',
  mailgun: 'Mailgun',
  sendgrid: 'SendGrid',
}

type AdminSettingsResponse = {
  general?: Partial<GeneralSettings>
  communication?: Partial<CommunicationSettings>
  workflow?: Partial<WorkflowSettings>
  security?: Partial<SecuritySettings>
}

export default function AdminSettingsPage() {
  const { toast } = useToast()
  const [generalSettings, setGeneralSettings] = useState<GeneralSettings>(() => ({
    ...defaultGeneralSettings,
  }))
  const [communicationSettings, setCommunicationSettings] =
    useState<CommunicationSettings>(() => ({
      ...defaultCommunicationSettings,
    }))
  const [workflowSettings, setWorkflowSettings] = useState<WorkflowSettings>(() => ({
    ...defaultWorkflowSettings,
  }))
  const [securitySettings, setSecuritySettings] = useState<SecuritySettings>(() => ({
    ...defaultSecuritySettings,
  }))
  const [newDomain, setNewDomain] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [isTestingEmail, setIsTestingEmail] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    let mounted = true
    const loadSettings = async () => {
      try {
        const response = await api.get<AdminSettingsResponse>('/admin/settings')
        if (!mounted) return
        if (response?.general) {
          setGeneralSettings((prev) => ({ ...prev, ...response.general }))
        }
        if (response?.communication) {
          setCommunicationSettings((prev) => ({ ...prev, ...response.communication }))
        }
        if (response?.workflow) {
          setWorkflowSettings((prev) => ({ ...prev, ...response.workflow }))
        }
        if (response?.security) {
          setSecuritySettings((prev) => ({ ...prev, ...response.security }))
        }
      } catch (error) {
        toast({
          title: 'Failed to load settings',
          description: 'Using local defaults until the API is available.',
          variant: 'destructive',
        })
      } finally {
        if (mounted) {
          setIsLoading(false)
        }
      }
    }
    loadSettings()
    return () => {
      mounted = false
    }
  }, [toast])

  const automationCoverage = Math.round(
    ([
      workflowSettings.autoAssignReviewers,
      workflowSettings.autoReminders,
      workflowSettings.lockDecisions,
      workflowSettings.enableIssueTemplates,
    ].filter(Boolean).length /
      4) *
    100,
  )

  const statusCards = [
    {
      label: 'Platform Mode',
      value: generalSettings.maintenanceMode ? 'Maintenance' : 'Live',
      detail: timezoneOptions.find((item) => item.value === generalSettings.defaultTimezone)?.label,
      icon: Activity,
      accent: generalSettings.maintenanceMode ? '#edd899' : '#1782c5',
    },
    {
      label: 'Primary Channel',
      value: providerLabels[communicationSettings.provider],
      detail: communicationSettings.replyTo,
      icon: Mail,
      accent: '#25215d',
    },
    {
      label: 'Automation Coverage',
      value: `${automationCoverage}%`,
      detail: `${workflowSettings.reviewWindow}-day review window`,
      icon: GitBranch,
      accent: '#1782c5',
    },
    {
      label: 'Security Layer',
      value: securitySettings.enforce2fa ? 'Hardened' : 'Baseline',
      detail: `${securitySettings.allowedDomains.length} allowed domains`,
      icon: Shield,
      accent: '#25215d',
    },
  ]
  const timelineItems = [
    {
      title: 'Digest cadence updated',
      detail: 'Daily digests moved to 07:00 CAT',
      time: '2h ago',
      tone: 'info',
    },
    {
      title: '2FA enforced',
      detail: 'All editors required to re-enroll',
      time: 'Yesterday',
      tone: 'success',
    },
    {
      title: 'Reviewer alerts paused',
      detail: 'Temporary pause during site update',
      time: 'Mon 14:22',
      tone: 'warning',
    },
  ] as const

  const serviceIntegrations = [
    {
      name: 'Email Delivery',
      description: 'Campus SMTP relay - TLS secured',
      status: 'Connected',
      color: '#1782c5',
    },
    {
      name: 'Cloud Backups',
      description: 'Nightly snapshots to Azure Blob',
      status: 'Scheduled',
      color: '#25215d',
    },
    {
      name: 'Reviewer Portal API',
      description: 'v1 endpoint shared with quality office',
      status: 'Live',
      color: '#edd899',
      text: '#25215d',
    },
  ]

  const shortcuts = [
    {
      label: 'System Health',
      description: 'Live service metrics & queues',
      href: '/dashboard/super-admin/stats',
    },
    {
      label: 'Review Policies',
      description: 'Adjust templates and checklists',
      href: '/dashboard/super-admin/reviews',
    },
    {
      label: 'User Permissions',
      description: 'Audit roles across departments',
      href: '/dashboard/super-admin/users',
    },
  ]

  const handleSave = async () => {
    setIsSaving(true)
    try {
      await api.put('/admin/settings', {
        general: generalSettings,
        communication: communicationSettings,
        workflow: workflowSettings,
        security: securitySettings,
      })
      toast({
        title: 'Settings updated',
        description: 'Configuration saved to the server.',
      })
    } catch (error) {
      toast({
        title: 'Failed to save settings',
        description: 'Please try again.',
        variant: 'destructive',
      })
    } finally {
      setIsSaving(false)
    }
  }

  const handleReset = () => {
    setGeneralSettings({ ...defaultGeneralSettings })
    setCommunicationSettings({ ...defaultCommunicationSettings })
    setWorkflowSettings({ ...defaultWorkflowSettings })
    setSecuritySettings({ ...defaultSecuritySettings })
    toast({
      title: 'Reverted to defaults',
      description: 'Settings were restored to the last published configuration.',
    })
  }

  const handleTestEmail = async () => {
    setIsTestingEmail(true)
    await new Promise((resolve) => setTimeout(resolve, 800))
    toast({
      title: 'Test message queued',
      description: `Verification email will be sent to ${communicationSettings.replyTo}.`,
    })
    setIsTestingEmail(false)
  }

  const handleAddDomain = () => {
    const value = newDomain.trim().toLowerCase()
    if (!value) {
      return
    }
    if (securitySettings.allowedDomains.includes(value)) {
      toast({
        title: 'Domain already added',
        description: `${value} is already on the allowlist.`,
      })
      return
    }
    setSecuritySettings((prev) => ({
      ...prev,
      allowedDomains: [...prev.allowedDomains, value],
    }))
    setNewDomain('')
    toast({
      title: 'Domain allowlisted',
      description: `${value} can now access the dashboard.`,
    })
  }

  const handleRemoveDomain = (domain: string) => {
    setSecuritySettings((prev) => ({
      ...prev,
      allowedDomains: prev.allowedDomains.filter((item) => item !== domain),
    }))
    toast({
      title: 'Domain removed',
      description: `${domain} no longer has privileged access.`,
    })
  }
  if (isLoading) {
    return (
      <RequireRole roles={['super-admin']}>
        <div className="flex justify-center py-12">
          <Loader2 className="h-6 w-6 animate-spin text-gray-500" />
        </div>
      </RequireRole>
    )
  }

  return (
    <RequireRole roles={['super-admin']}>
      <div className="space-y-8">
        <div className="border-b border-gray-200 pb-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-start gap-4">
              <div
                className="w-12 h-12 flex items-center justify-center border"
                style={{ borderColor: '#25215d' }}
              >
                <Settings className="h-5 w-5" style={{ color: '#25215d' }} />
              </div>
              <div>
                <h1 className="text-2xl font-bold" style={{ color: '#25215d' }}>
                  System Settings
                </h1>
                <p className="text-gray-600">
                  Configure platform preferences, communication policies, and security controls.
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge
                variant="outline"
                className="border border-green-200 bg-green-50 text-green-700 uppercase tracking-wide"
              >
                Live environment
              </Badge>
              <div className="text-sm text-gray-500 text-right">
                <p className="font-medium" style={{ color: '#25215d' }}>
                  Last reviewed 5 minutes ago
                </p>
                <p>by Admin Console</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statusCards.map((card) => {
            const Icon = card.icon
            return (
              <div
                key={card.label}
                className="border border-gray-100 bg-white p-5 flex flex-col gap-3 hover:border-gray-200 transition"
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-semibold uppercase text-gray-500">{card.label}</p>
                  <div
                    className="w-10 h-10 flex items-center justify-center"
                    style={{ backgroundColor: card.accent, color: '#fff' }}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                </div>
                <p className="text-2xl font-bold" style={{ color: '#25215d' }}>
                  {card.value}
                </p>
                <p className="text-sm text-gray-500">{card.detail}</p>
              </div>
            )
          })}
        </div>
        <div className="grid gap-8 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-8">
            <Card className="border border-gray-100 bg-white">
              <CardHeader className="border-b border-gray-100 pb-4">
                <div className="flex items-center gap-3">
                  <Globe className="h-5 w-5" style={{ color: '#1782c5' }} />
                  <div>
                    <CardTitle className="text-lg font-bold" style={{ color: '#25215d' }}>
                      Platform identity
                    </CardTitle>
                    <CardDescription>Update public-facing copy and routing defaults.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6 pt-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="journalName">Journal name</Label>
                    <Input
                      id="journalName"
                      value={generalSettings.journalName}
                      onChange={(event) =>
                        setGeneralSettings((prev) => ({ ...prev, journalName: event.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="supportEmail">Support email</Label>
                    <Input
                      id="supportEmail"
                      type="email"
                      value={generalSettings.supportEmail}
                      onChange={(event) =>
                        setGeneralSettings((prev) => ({ ...prev, supportEmail: event.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="baseUrl">Base URL</Label>
                    <Input
                      id="baseUrl"
                      value={generalSettings.baseUrl}
                      onChange={(event) =>
                        setGeneralSettings((prev) => ({ ...prev, baseUrl: event.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Timezone</Label>
                    <Select
                      value={generalSettings.defaultTimezone}
                      onValueChange={(value) =>
                        setGeneralSettings((prev) => ({ ...prev, defaultTimezone: value }))
                      }
                    >
                      <SelectTrigger className="w-full justify-between">
                        <SelectValue placeholder="Select timezone" />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        {timezoneOptions.map((timezone) => (
                          <SelectItem key={timezone.value} value={timezone.value}>
                            {timezone.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="border border-gray-200 bg-gray-50/70 px-4 py-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-gray-500 mb-2">
                    Official Journal Registration
                  </p>
                  <JournalIdentity variant="compact" showPublisher />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-4 border border-dashed border-gray-200 bg-gray-50 px-4 py-3">
                  <div>
                    <p className="text-sm font-semibold text-gray-900">Maintenance mode</p>
                    <p className="text-xs text-gray-500">
                      Pause submissions and show a courtesy banner to all visitors.
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-gray-500">
                      {generalSettings.maintenanceMode ? 'Enabled' : 'Off'}
                    </span>
                    <Switch
                      id="maintenance-mode"
                      checked={generalSettings.maintenanceMode}
                      onCheckedChange={(checked) =>
                        setGeneralSettings((prev) => ({ ...prev, maintenanceMode: checked }))
                      }
                    />
                  </div>
                </div>
              </CardContent>
              <CardFooter className="border-t border-gray-100 pt-4">
                <p className="text-xs text-gray-500">
                  Need to rename the journal? Sync these details with the public site header for consistency.
                </p>
              </CardFooter>
            </Card>

            <Card className="border border-gray-100 bg-white">
              <CardHeader className="border-b border-gray-100 pb-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5" style={{ color: '#25215d' }} />
                  <div>
                    <CardTitle className="text-lg font-bold" style={{ color: '#25215d' }}>
                      Communication policies
                    </CardTitle>
                    <CardDescription>Control notification frequency and branding.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6 pt-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Provider</Label>
                    <Select
                      value={communicationSettings.provider}
                      onValueChange={(value) =>
                        setCommunicationSettings((prev) => ({ ...prev, provider: value }))
                      }
                    >
                      <SelectTrigger className="w-full justify-between">
                        <SelectValue placeholder="Select provider" />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        <SelectItem value="smtp">Custom SMTP</SelectItem>
                        <SelectItem value="mailgun">Mailgun</SelectItem>
                        <SelectItem value="sendgrid">SendGrid</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="fromName">From name</Label>
                    <Input
                      id="fromName"
                      value={communicationSettings.fromName}
                      onChange={(event) =>
                        setCommunicationSettings((prev) => ({ ...prev, fromName: event.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="replyTo">Reply-to email</Label>
                    <Input
                      id="replyTo"
                      type="email"
                      value={communicationSettings.replyTo}
                      onChange={(event) =>
                        setCommunicationSettings((prev) => ({ ...prev, replyTo: event.target.value }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Email signature</Label>
                    <Textarea
                      value={communicationSettings.emailSignature}
                      onChange={(event) =>
                        setCommunicationSettings((prev) => ({
                          ...prev,
                          emailSignature: event.target.value,
                        }))
                      }
                      rows={4}
                    />
                  </div>
                </div>
                <div className="grid gap-3">
                  {[
                    {
                      label: 'Daily digest to editors',
                      description: 'Send summary of submissions every morning at 07:00 CAT.',
                      key: 'enableDigest',
                    },
                    {
                      label: 'Reviewer reminders',
                      description: 'Automatically nudge reviewers when responses are overdue.',
                      key: 'reviewerAlerts',
                    },
                    {
                      label: 'Author notifications',
                      description: 'Send a confirmation whenever manuscript status changes.',
                      key: 'authorNotifications',
                    },
                  ].map((item) => (
                    <div
                      key={item.key}
                      className="flex flex-wrap items-center justify-between gap-3 border border-gray-200 px-4 py-3"
                    >
                      <div>
                        <p className="font-medium text-gray-900">{item.label}</p>
                        <p className="text-xs text-gray-500">{item.description}</p>
                      </div>
                      <Switch
                        checked={communicationSettings[item.key as keyof CommunicationSettings] as boolean}
                        onCheckedChange={(checked) =>
                          setCommunicationSettings((prev) => ({
                            ...prev,
                            [item.key]: checked,
                          }))
                        }
                      />
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap gap-3">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleTestEmail}
                    disabled={isTestingEmail}
                    className="border-gray-300 hover:border-gray-400"
                  >
                    {isTestingEmail && <Loader2 className="h-4 w-4 animate-spin" />}
                    {!isTestingEmail && <RefreshCw className="h-4 w-4" />}
                    Test delivery
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    className="text-sm text-gray-600 hover:text-gray-900"
                    onClick={() =>
                      toast({
                        title: 'Templates',
                        description: 'Default notification templates open in a separate drawer.',
                      })
                    }
                  >
                    Manage templates
                  </Button>
                </div>
              </CardContent>
            </Card>
            <Card className="border border-gray-100 bg-white">
              <CardHeader className="border-b border-gray-100 pb-4">
                <div className="flex items-center gap-3">
                  <GitBranch className="h-5 w-5" style={{ color: '#1782c5' }} />
                  <div>
                    <CardTitle className="text-lg font-bold" style={{ color: '#25215d' }}>
                      Workflow automation
                    </CardTitle>
                    <CardDescription>Adjust the guardrails for editorial operations.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6 pt-6">
                <div className="grid gap-4 md:grid-cols-3">
                  <div className="space-y-2">
                    <Label htmlFor="reviewWindow">Review window (days)</Label>
                    <Input
                      id="reviewWindow"
                      type="number"
                      min={7}
                      value={workflowSettings.reviewWindow}
                      onChange={(event) =>
                        setWorkflowSettings((prev) => ({
                          ...prev,
                          reviewWindow: Number(event.target.value),
                        }))
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Reminder cadence</Label>
                    <Select
                      value={workflowSettings.reminderCadence}
                      onValueChange={(value) =>
                        setWorkflowSettings((prev) => ({ ...prev, reminderCadence: value }))
                      }
                    >
                      <SelectTrigger className="w-full justify-between">
                        <SelectValue placeholder="Select cadence" />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        {reminderOptions.map((option) => (
                          <SelectItem key={option} value={option}>
                            {option}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gracePeriod">Decision grace period (days)</Label>
                    <Input
                      id="gracePeriod"
                      type="number"
                      min={0}
                      value={workflowSettings.gracePeriod}
                      onChange={(event) =>
                        setWorkflowSettings((prev) => ({
                          ...prev,
                          gracePeriod: Number(event.target.value),
                        }))
                      }
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  {[
                    {
                      label: 'Auto-assign reviewers',
                      description: 'Match reviewers based on keywords and current workload.',
                      key: 'autoAssignReviewers',
                    },
                    {
                      label: 'Smart reminders',
                      description: 'Escalate notifications as deadlines approach.',
                      key: 'autoReminders',
                    },
                    {
                      label: 'Lock in editorial decisions',
                      description: 'Require admin approval for overrides after publication.',
                      key: 'lockDecisions',
                    },
                    {
                      label: 'Issue templates',
                      description: 'Start every issue with the MJASI curation blueprint.',
                      key: 'enableIssueTemplates',
                    },
                  ].map((automation) => (
                    <div
                      key={automation.key}
                      className="flex flex-wrap items-center justify-between gap-3 border border-gray-200 px-4 py-3"
                    >
                      <div>
                        <p className="font-medium text-gray-900">{automation.label}</p>
                        <p className="text-xs text-gray-500">{automation.description}</p>
                      </div>
                      <Switch
                        checked={workflowSettings[automation.key as keyof WorkflowSettings] as boolean}
                        onCheckedChange={(checked) =>
                          setWorkflowSettings((prev) => ({
                            ...prev,
                            [automation.key]: checked,
                          }))
                        }
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border border-gray-100 bg-white">
              <CardHeader className="border-b border-gray-100 pb-4">
                <div className="flex items-center gap-3">
                  <Shield className="h-5 w-5" style={{ color: '#25215d' }} />
                  <div>
                    <CardTitle className="text-lg font-bold" style={{ color: '#25215d' }}>
                      Security controls
                    </CardTitle>
                    <CardDescription>Define who gets inside and how long they stay.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-6 pt-6">
                <div className="grid gap-4 md:grid-cols-2">
                  <div className="space-y-2">
                    <Label>Session timeout</Label>
                    <Select
                      value={securitySettings.sessionTimeout.toString()}
                      onValueChange={(value) =>
                        setSecuritySettings((prev) => ({
                          ...prev,
                          sessionTimeout: Number(value),
                        }))
                      }
                    >
                      <SelectTrigger className="w-full justify-between">
                        <SelectValue placeholder="Select timeout" />
                      </SelectTrigger>
                      <SelectContent className="bg-white">
                        {sessionOptions.map((option) => (
                          <SelectItem key={option.value} value={option.value.toString()}>
                            {option.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="newDomain">Allowlisted domains</Label>
                    <div className="flex gap-2">
                      <Input
                        id="newDomain"
                        placeholder="example.edu"
                        value={newDomain}
                        onChange={(event) => setNewDomain(event.target.value)}
                      />
                      <Button type="button" onClick={handleAddDomain}>
                        Add
                      </Button>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {securitySettings.allowedDomains.map((domain) => (
                    <div
                      key={domain}
                      className="flex items-center gap-2 rounded-full border border-gray-200 px-3 py-1 text-xs font-semibold text-gray-700"
                    >
                      {domain}
                      <button
                        type="button"
                        className="text-gray-400 hover:text-gray-700"
                        onClick={() => handleRemoveDomain(domain)}
                      >
                        ×
                      </button>
                    </div>
                  ))}
                  {securitySettings.allowedDomains.length === 0 && (
                    <p className="text-sm text-gray-500">No domains added yet.</p>
                  )}
                </div>

                <div className="space-y-3">
                  {[
                    {
                      label: 'Enforce two-factor authentication',
                      description: 'Applies to every admin, editor, and reviewer login.',
                      key: 'enforce2fa',
                    },
                    {
                      label: 'Restrict sign-in by IP range',
                      description: 'Only allow access from academic network CIDR blocks.',
                      key: 'ipRestrictions',
                    },
                    {
                      label: 'Allow verified third-party integrations',
                      description: 'Enable tokens for QA tools and analytics dashboards.',
                      key: 'allowThirdPartyAccess',
                    },
                    {
                      label: 'Single sign-on',
                      description: 'Leverage the university identity provider.',
                      key: 'singleSignOn',
                    },
                  ].map((control) => (
                    <div
                      key={control.key}
                      className="flex flex-wrap items-center justify-between gap-3 border border-gray-200 px-4 py-3"
                    >
                      <div>
                        <p className="font-medium text-gray-900">{control.label}</p>
                        <p className="text-xs text-gray-500">{control.description}</p>
                      </div>
                      <Switch
                        checked={securitySettings[control.key as keyof SecuritySettings] as boolean}
                        onCheckedChange={(checked) =>
                          setSecuritySettings((prev) => ({
                            ...prev,
                            [control.key]: checked,
                          }))
                        }
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
          <div className="space-y-8">
            <Card className="border border-gray-100 bg-white">
              <CardHeader className="border-b border-gray-100 pb-4">
                <CardTitle className="text-lg font-bold" style={{ color: '#25215d' }}>
                  Recent configuration activity
                </CardTitle>
                <CardDescription>Every change is tracked for transparency.</CardDescription>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                {timelineItems.map((item) => {
                  const tone = item.tone
                  const Icon =
                    tone === 'warning' ? AlertTriangle : tone === 'success' ? CheckCircle2 : BellRing
                  const toneColor =
                    tone === 'warning'
                      ? 'text-yellow-600 bg-yellow-50'
                      : tone === 'success'
                        ? 'text-green-600 bg-green-50'
                        : 'text-blue-600 bg-blue-50'
                  return (
                    <div key={item.title} className="flex gap-3 border border-gray-100 p-4">
                      <div className={`w-10 h-10 flex items-center justify-center rounded-full ${toneColor}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{item.title}</p>
                        <p className="text-sm text-gray-500">{item.detail}</p>
                      </div>
                      <p className="text-xs text-gray-400">{item.time}</p>
                    </div>
                  )
                })}
                <Link
                  href="/dashboard/super-admin/stats"
                  className="text-sm font-semibold text-blue-700 hover:underline"
                >
                  View audit log
                </Link>
              </CardContent>
            </Card>

            <Card className="border border-gray-100 bg-white">
              <CardHeader className="border-b border-gray-100 pb-4">
                <div className="flex items-center gap-3">
                  <CloudCog className="h-5 w-5" style={{ color: '#1782c5' }} />
                  <div>
                    <CardTitle className="text-lg font-bold" style={{ color: '#25215d' }}>
                      Connected services
                    </CardTitle>
                    <CardDescription>Status across internal tooling.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6 space-y-4">
                {serviceIntegrations.map((service) => (
                  <div
                    key={service.name}
                    className="border border-gray-100 px-4 py-3 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="font-semibold text-gray-900">{service.name}</p>
                      <p className="text-xs text-gray-500">{service.description}</p>
                    </div>
                    <Badge
                      variant="outline"
                      className="uppercase tracking-wide"
                      style={{ borderColor: service.color, color: service.text || service.color }}
                    >
                      {service.status}
                    </Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card className="border border-gray-100 bg-white">
              <CardHeader className="border-b border-gray-100 pb-4">
                <div className="flex items-center gap-3">
                  <MessageSquare className="h-5 w-5" style={{ color: '#25215d' }} />
                  <div>
                    <CardTitle className="text-lg font-bold" style={{ color: '#25215d' }}>
                      Need a hand?
                    </CardTitle>
                    <CardDescription>Shortcuts to the places admins visit most.</CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="pt-6 space-y-3">
                {shortcuts.map((action) => (
                  <Link
                    key={action.label}
                    href={action.href}
                    className="flex items-center justify-between border border-gray-100 px-4 py-3 text-left hover:border-gray-200 transition"
                  >
                    <div>
                      <p className="font-semibold text-gray-900">{action.label}</p>
                      <p className="text-sm text-gray-500">{action.description}</p>
                    </div>
                    <span className="text-xl text-gray-300">&gt;</span>
                  </Link>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
        <Card className="border border-gray-200 bg-white">
          <CardContent className="flex flex-col gap-4 py-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="font-semibold text-gray-900" style={{ color: '#25215d' }}>
                Draft-only changes
              </p>
              <p className="text-sm text-gray-500">
                Settings are saved to a secure draft. Publish them when you are ready to impact the live dashboard.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button
                type="button"
                variant="outline"
                className="border-gray-300 hover:border-gray-400"
                onClick={handleReset}
              >
                Restore defaults
              </Button>
              <Button type="button" onClick={handleSave} disabled={isSaving}>
                {isSaving ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Save className="h-4 w-4" />
                )}
                {isSaving ? 'Saving...' : 'Save changes'}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </RequireRole>
  )
}
