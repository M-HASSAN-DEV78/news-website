import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useToast } from "../../hooks/useToast";
import { authApi } from "../../api/auth";
import { usersApi } from "../../api/users";
import Card from "../../components/ui/Card";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import ImageUpload from "../../components/ui/ImageUpload";
import { Save, KeyRound } from "lucide-react";

export default function ProfilePage() {
  const { user, setUser } = useAuth();
  const toast = useToast();

  const [name, setName] = useState(user?.name || "");
  const [avatar, setAvatar] = useState(user?.avatar || "");
  const [savingProfile, setSavingProfile] = useState(false);

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [savingPassword, setSavingPassword] = useState(false);

  const handleSaveProfile = async () => {
    setSavingProfile(true);
    try {
      // ASSUMPTION: users can update their own record via PUT /users/:id.
      // If the backend instead exposes a dedicated PUT /auth/me for
      // self-service profile edits, swap the call below to that endpoint.
      const res = await usersApi.update(user._id, { name, avatar });
      setUser((u) => ({ ...u, ...(res?.data || { name, avatar }) }));
      toast.success("Profile updated.");
    } catch (err) {
      toast.error(err);
    } finally {
      setSavingProfile(false);
    }
  };

  const handleChangePassword = async () => {
    if (!currentPassword || !newPassword) {
      toast.error("Fill in both password fields.");
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error("New passwords don't match.");
      return;
    }
    setSavingPassword(true);
    try {
      await authApi.changePassword(currentPassword, newPassword);
      toast.success("Password changed.");
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
    } catch (err) {
      toast.error(err);
    } finally {
      setSavingPassword(false);
    }
  };

  return (
    <div className="max-w-xl space-y-4">
      <Card className="p-5 space-y-4">
        <h3 className="font-display text-lg">Profile</h3>
        <div className="w-24">
          <ImageUpload value={avatar} onChange={setAvatar} aspect="aspect-square" label="Avatar" />
        </div>
        <Input label="Full name" value={name} onChange={(e) => setName(e.target.value)} />
        <Input label="Email" value={user?.email || ""} disabled hint="Contact a Super Admin to change your email." />
        <div className="flex justify-end">
          <Button icon={Save} onClick={handleSaveProfile} loading={savingProfile}>Save changes</Button>
        </div>
      </Card>

      <Card className="p-5 space-y-4">
        <h3 className="font-display text-lg">Change password</h3>
        <Input label="Current password" type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} />
        <Input label="New password" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} />
        <Input label="Confirm new password" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} />
        <div className="flex justify-end">
          <Button icon={KeyRound} variant="outline" onClick={handleChangePassword} loading={savingPassword}>
            Update password
          </Button>
        </div>
      </Card>
    </div>
  );
}
