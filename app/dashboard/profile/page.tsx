"use client"

import { useState, useRef } from "react"
import { useAuth } from "@/contexts/auth-context"
import { useProfile, useUpdateProfile, useUploadProfilePhoto, useRemoveProfilePhoto, useChangePassword, useChangeEmail } from "@/hooks/use-api"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { LoadingSpinner } from "@/components/ui/loading-spinner"
import { useToast } from "@/hooks/use-toast"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"
import {
    User,
    Mail,
    Lock,
    Camera,
    Save,
    Loader2,
    Shield,
    Calendar,
    Eye,
    EyeOff,
    Trash2,
} from "@/components/ui/icons"
import { RoleSwitcher } from '@/components/dashboard/role-switcher'
import { mutate } from "swr"
import { JOURNAL_CATEGORIES } from "@/lib/constants"
import { API_BASE_URL } from "@/lib/api"

export default function ProfilePage() {
    const { user } = useAuth()
    const { toast } = useToast()
    const fileInputRef = useRef<HTMLInputElement>(null)

    // Profile data - use auth context user or fetch from API
    const { data: profileData, isLoading: profileLoading } = useProfile()
    const profile = profileData || user

    // Mutations
    const { trigger: updateProfile, isMutating: isUpdating } = useUpdateProfile()
    const { trigger: uploadPhoto, isMutating: isUploadingPhoto } = useUploadProfilePhoto()
    const { trigger: removePhoto, isMutating: isRemovingPhoto } = useRemoveProfilePhoto()
    // We can use updateProfile for password/email too, or the specific wrappers if we kept them
    const { trigger: changePassword, isMutating: isChangingPassword } = useChangePassword()
    const { trigger: changeEmail, isMutating: isChangingEmail } = useChangeEmail()

    // Form states
    const [name, setName] = useState(profile?.name || "")
    const [affiliation, setAffiliation] = useState(profile?.affiliation || "")
    const [orcid, setOrcid] = useState(profile?.orcid || "")
    const [bio, setBio] = useState(profile?.bio || "")
    const [selectedCategories, setSelectedCategories] = useState<number[]>(profile?.categories?.map(c => c.id) || [])

    const [avatarPreview, setAvatarPreview] = useState<string | null>(null)
    const [selectedFile, setSelectedFile] = useState<File | null>(null)

    // Password change state
    const [newPassword, setNewPassword] = useState("")
    const [confirmPassword, setConfirmPassword] = useState("")
    const [showNewPassword, setShowNewPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    // Email change state
    const [newEmail, setNewEmail] = useState("")
    const [isEmailDialogOpen, setIsEmailDialogOpen] = useState(false)

    // Update form fields when profile loads
    useState(() => {
        if (profile) {
            setName(profile.name || "")
            setAffiliation(profile.affiliation || "")
            setOrcid(profile.orcid || "")
            setBio(profile.bio || "")
            setSelectedCategories(profile.categories?.map(c => c.id) || [])
        }
    })

    const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0]
        if (file) {
            if (file.size > 2 * 1024 * 1024) { // Controller says max 2048
                toast({
                    title: "File too large",
                    description: "Profile photo must be less than 2MB",
                    variant: "destructive",
                })
                return
            }

            setSelectedFile(file)
            const reader = new FileReader()
            reader.onloadend = () => {
                setAvatarPreview(reader.result as string)
            }
            reader.readAsDataURL(file)
        }
    }

    const handleUploadPhoto = async () => {
        if (!selectedFile) return

        try {
            const formData = new FormData()
            formData.append("photo", selectedFile) // Controller expects 'photo'

            await uploadPhoto(formData)
            toast({
                title: "Photo updated",
                description: "Your profile picture has been updated successfully",
            })

            // Refresh profile
            mutate("/profile")
            setAvatarPreview(null)
            setSelectedFile(null)
            if (fileInputRef.current) fileInputRef.current.value = ""
        } catch (error: any) {
            toast({
                title: "Upload failed",
                description: error.message || "Failed to upload photo",
                variant: "destructive",
            })
        }
    }

    const handleRemovePhoto = async () => {
        try {
            await removePhoto()
            toast({
                title: "Photo removed",
                description: "Your profile picture has been removed",
            })
            mutate("/profile")
            setAvatarPreview(null)
        } catch (error: any) {
            toast({
                title: "Remove failed",
                description: error.message || "Failed to remove photo",
                variant: "destructive",
            })
        }
    }

    const handleUpdateProfile = async () => {
        try {
            await updateProfile({
                name,
                affiliation,
                orcid,
                bio,
                category_ids: selectedCategories
            })
            toast({
                title: "Profile updated",
                description: "Your profile information has been saved",
            })
            mutate("/profile")
        } catch (error: any) {
            toast({
                title: "Update failed",
                description: error.message || "Failed to update profile",
                variant: "destructive",
            })
        }
    }

    const handleChangePassword = async () => {
        if (newPassword !== confirmPassword) {
            toast({
                title: "Passwords don't match",
                description: "New password and confirmation must match",
                variant: "destructive",
            })
            return
        }

        if (newPassword.length < 8) {
            toast({
                title: "Password too short",
                description: "Password must be at least 8 characters",
                variant: "destructive",
            })
            return
        }

        try {
            // Controller only expects 'password', no current_password check
            await changePassword({
                password: newPassword,
            })

            toast({
                title: "Password changed",
                description: "Your password has been updated successfully",
            })

            // Clear form
            setNewPassword("")
            setConfirmPassword("")
        } catch (error: any) {
            toast({
                title: "Password change failed",
                description: error.message || "Failed to change password",
                variant: "destructive",
            })
        }
    }

    const handleChangeEmail = async () => {
        if (!newEmail) {
            toast({
                title: "Missing information",
                description: "Please provide a new email address",
                variant: "destructive",
            })
            return
        }

        try {
            await changeEmail({ email: newEmail })
            toast({
                title: "Email updated",
                description: "Your email address has been changed successfully",
            })

            setIsEmailDialogOpen(false)
            setNewEmail("")
            mutate("/profile")
        } catch (error: any) {
            toast({
                title: "Email change failed",
                description: error.message || "Failed to change email",
                variant: "destructive",
            })
        }
    }

    if (profileLoading) {
        return (
            <div className="flex justify-center py-12">
                <LoadingSpinner size="lg" />
            </div>
        )
    }

    const userInitials = profile?.name
        ?.split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
        .slice(0, 2) || "U"

    // Handle profile photo URL
    let displayAvatar = avatarPreview

    if (!displayAvatar && profile?.profile_photo_url) {
        // If it's a complete URL (starts with http), use it
        if (profile.profile_photo_url.startsWith("http")) {
            displayAvatar = profile.profile_photo_url
        } else {
            // Otherwise assume it's relative and needs the backend base URL
            // We strip '/api' from the end of the configured API_URL to get the root
            const baseUrl = API_BASE_URL.replace(/\/api\/?$/, "")

            // Ensure proper slash handling
            const path = profile.profile_photo_url.startsWith("/")
                ? profile.profile_photo_url
                : `/${profile.profile_photo_url}`

            displayAvatar = `${baseUrl}${path}`
        }
    } else if (!displayAvatar) {
        // Fallback to avatar field if profile_photo_url is missing
        displayAvatar = profile?.avatar || null
    }

    return (
        <div className="space-y-8 pb-16">
            {/* Header */}
            <div className="border-b border-gray-200 pb-6">
                <div className="flex items-center gap-3">
                    <div
                        className="w-12 h-12 flex items-center justify-center border"
                        style={{ borderColor: "#25215d", backgroundColor: "#25215d" }}
                    >
                        <User className="h-6 w-6 text-white" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold" style={{ color: "#25215d" }}>
                            Profile Settings
                        </h1>
                        <p className="text-gray-600 mt-1">
                            Manage your account information and preferences
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Left Column - Avatar & Basic Info */}
                <div className="lg:col-span-1 space-y-6">
                    {/* Avatar Card */}
                    <Card className="border border-gray-200 rounded-none">
                        <CardHeader className="border-b border-gray-100">
                            <CardTitle className="flex items-center gap-2 text-lg font-bold" style={{ color: "#25215d" }}>
                                <Camera className="h-5 w-5" />
                                Profile Picture
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <div className="flex flex-col items-center gap-4">
                                <Avatar className="h-32 w-32 rounded-none border-0" style={{ borderColor: "#1782c5" }}>
                                    <AvatarImage src={displayAvatar || undefined} />
                                    <AvatarFallback className="text-2xl font-bold" style={{ backgroundColor: "#25215d", color: "white" }}>
                                        {userInitials}
                                    </AvatarFallback>
                                </Avatar>

                                <input
                                    ref={fileInputRef}
                                    type="file"
                                    accept="image/*"
                                    className="hidden"
                                    onChange={handleAvatarChange}
                                />

                                <div className="flex flex-col gap-2 w-full">
                                    <Button
                                        variant="outline"
                                        className="w-full rounded-none border-gray-300"
                                        onClick={() => fileInputRef.current?.click()}
                                        disabled={isUploadingPhoto}
                                    >
                                        <Camera className="h-4 w-4 mr-2" />
                                        Choose Photo
                                    </Button>

                                    {selectedFile ? (
                                        <Button
                                            className="w-full rounded-none"
                                            style={{ backgroundColor: "#1782c5" }}
                                            onClick={handleUploadPhoto}
                                            disabled={isUploadingPhoto}
                                        >
                                            {isUploadingPhoto && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                                            Upload New Photo
                                        </Button>
                                    ) : (displayAvatar && !avatarPreview && (
                                        <Button
                                            variant="destructive"
                                            className="w-full rounded-none"
                                            onClick={handleRemovePhoto}
                                            disabled={isRemovingPhoto}
                                        >
                                            {isRemovingPhoto ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Trash2 className="h-4 w-4 mr-2" />}
                                            Remove Photo
                                        </Button>
                                    ))}
                                </div>

                                <p className="text-xs text-gray-500 text-center">
                                    JPG, PNG or GIF. Max size 2MB.
                                </p>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Account Info Card */}
                    <Card className="border border-gray-200 rounded-none">
                        <CardHeader className="border-b border-gray-100">
                            <CardTitle className="flex items-center gap-2 text-lg font-bold" style={{ color: "#25215d" }}>
                                <Shield className="h-5 w-5" />
                                Account Information
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="pt-6 space-y-4">
                            <div>
                                <Label className="text-xs font-bold text-gray-500 uppercase">User ID</Label>
                                <p className="text-sm font-mono text-gray-900 mt-1">#{profile?.id}</p>
                            </div>

                            <div>
                                <Label className="text-xs font-bold text-gray-500 uppercase">Roles</Label>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {profile?.roles?.map((role) => (
                                        <Badge
                                            key={role}
                                            className="rounded-none"
                                            style={{ backgroundColor: "#1782c5", color: "white" }}
                                        >
                                            {role.replace("_", " ")}
                                        </Badge>
                                    ))}
                                </div>
                                <div className="mt-4">
                                    <Label className="text-xs font-bold text-gray-500 uppercase">Active Role</Label>
                                    <div className="mt-2">
                                        <RoleSwitcher />
                                    </div>
                                </div>
                            </div>

                            {profile?.created_at && (
                                <div>
                                    <Label className="text-xs font-bold text-gray-500 uppercase">Member Since</Label>
                                    <div className="flex items-center gap-2 mt-1">
                                        <Calendar className="h-4 w-4 text-gray-400" />
                                        <p className="text-sm text-gray-900">
                                            {new Date(profile.created_at).toLocaleDateString()}
                                        </p>
                                    </div>
                                </div>
                            )}
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column - Forms */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Personal Information */}
                    <Card className="border border-gray-200 rounded-none">
                        <CardHeader className="border-b border-gray-100">
                            <CardTitle className="flex items-center gap-2 text-lg font-bold" style={{ color: "#25215d" }}>
                                <User className="h-5 w-5" />
                                Personal Information
                            </CardTitle>
                            <CardDescription>Update your personal details</CardDescription>
                        </CardHeader>
                        <CardContent className="pt-6 space-y-4">
                            <div className="space-y-2">
                                <Label htmlFor="name">Full Name</Label>
                                <Input
                                    id="name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="rounded-none"
                                    placeholder="Enter your full name"
                                />
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="email">Email Address</Label>
                                <div className="flex gap-2">
                                    <Input
                                        id="email"
                                        value={profile?.email || ""}
                                        disabled
                                        className="rounded-none bg-gray-50"
                                    />
                                    <Dialog open={isEmailDialogOpen} onOpenChange={setIsEmailDialogOpen}>
                                        <DialogTrigger asChild>
                                            <Button variant="outline" className="rounded-none border-gray-300">
                                                <Mail className="h-4 w-4 mr-2" />
                                                Change
                                            </Button>
                                        </DialogTrigger>
                                        <DialogContent className="rounded-none">
                                            <DialogHeader>
                                                <DialogTitle>Change Email Address</DialogTitle>
                                                <DialogDescription>
                                                    Enter your new email address
                                                </DialogDescription>
                                            </DialogHeader>
                                            <div className="space-y-4 py-4">
                                                <div className="space-y-2">
                                                    <Label htmlFor="new-email">New Email</Label>
                                                    <Input
                                                        id="new-email"
                                                        type="email"
                                                        value={newEmail}
                                                        onChange={(e) => setNewEmail(e.target.value)}
                                                        className="rounded-none"
                                                        placeholder="new@example.com"
                                                    />
                                                </div>
                                            </div>
                                            <DialogFooter>
                                                <Button
                                                    variant="outline"
                                                    onClick={() => setIsEmailDialogOpen(false)}
                                                    className="rounded-none"
                                                >
                                                    Cancel
                                                </Button>
                                                <Button
                                                    onClick={handleChangeEmail}
                                                    disabled={isChangingEmail}
                                                    className="rounded-none"
                                                    style={{ backgroundColor: "#1782c5" }}
                                                >
                                                    {isChangingEmail && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                                                    Update Email
                                                </Button>
                                            </DialogFooter>
                                        </DialogContent>
                                    </Dialog>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <Label htmlFor="affiliation">Affiliation</Label>
                                    <Input
                                        id="affiliation"
                                        value={affiliation}
                                        onChange={(e) => setAffiliation(e.target.value)}
                                        className="rounded-none"
                                        placeholder="University or Organization"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <Label htmlFor="orcid">ORCID (Optional)</Label>
                                    <Input
                                        id="orcid"
                                        value={orcid}
                                        onChange={(e) => setOrcid(e.target.value)}
                                        className="rounded-none"
                                        placeholder="0000-0000-0000-0000"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="bio">Bio (Optional)</Label>
                                <Textarea
                                    id="bio"
                                    value={bio}
                                    onChange={(e) => setBio(e.target.value)}
                                    className="rounded-none resize-none"
                                    rows={4}
                                    placeholder="Tell us about yourself..."
                                />
                            </div>

                            <div className="space-y-4">
                                <Label>Areas of Expertise</Label>
                                <div className="flex flex-wrap gap-4">
                                    {JOURNAL_CATEGORIES.map(category => (
                                        <div key={category.id} className="flex items-center space-x-2">
                                            <Checkbox
                                                id={`category-${category.id}`}
                                                checked={selectedCategories.includes(category.id)}
                                                onCheckedChange={(checked) => {
                                                    setSelectedCategories(prev =>
                                                        checked
                                                            ? [...prev, category.id]
                                                            : prev.filter(id => id !== category.id)
                                                    )
                                                }}
                                            />
                                            <label
                                                htmlFor={`category-${category.id}`}
                                                className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                            >
                                                {category.name}
                                            </label>
                                        </div>
                                    ))}
                                </div>
                                <p className="text-xs text-muted-foreground">Select your primary research fields.</p>
                            </div>

                            <Button
                                onClick={handleUpdateProfile}
                                disabled={isUpdating}
                                className="rounded-none"
                                style={{ backgroundColor: "#25215d" }}
                            >
                                {isUpdating && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                                <Save className="h-4 w-4 mr-2" />
                                Save Changes
                            </Button>
                        </CardContent>
                    </Card>

                    {/* Security Settings */}
                    <Card className="border border-gray-200 rounded-none">
                        <CardHeader className="border-b border-gray-100">
                            <CardTitle className="flex items-center gap-2 text-lg font-bold" style={{ color: "#25215d" }}>
                                <Lock className="h-5 w-5" />
                                Security Settings
                            </CardTitle>
                            <CardDescription>Change your password to keep your account secure</CardDescription>
                        </CardHeader>
                        <CardContent className="pt-6 space-y-4">
                            {/* Controller does not check current password, so we only ask for new */}
                            <div className="space-y-2">
                                <Label htmlFor="new-password">New Password</Label>
                                <div className="relative">
                                    <Input
                                        id="new-password"
                                        type={showNewPassword ? "text" : "password"}
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        className="rounded-none pr-10"
                                        placeholder="Enter new password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowNewPassword(!showNewPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                    >
                                        {showNewPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                    </button>
                                </div>
                                <p className="text-xs text-gray-500">Must be at least 8 characters</p>
                            </div>

                            <div className="space-y-2">
                                <Label htmlFor="confirm-password">Confirm New Password</Label>
                                <div className="relative">
                                    <Input
                                        id="confirm-password"
                                        type={showConfirmPassword ? "text" : "password"}
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="rounded-none pr-10"
                                        placeholder="Confirm new password"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                                    >
                                        {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                                    </button>
                                </div>
                            </div>

                            <Button
                                onClick={handleChangePassword}
                                disabled={isChangingPassword || !newPassword || !confirmPassword}
                                className="rounded-none"
                                style={{ backgroundColor: "#1782c5" }}
                            >
                                {isChangingPassword && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
                                <Lock className="h-4 w-4 mr-2" />
                                Change Password
                            </Button>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    )
}
