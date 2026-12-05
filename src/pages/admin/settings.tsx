import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { mockSettings } from "../../data/mockData/settings";
import { panel, primary } from "./_shared";

const settingsFields = [
  ["companyName", "Company name"],
  ["tagline", "Tagline"],
  ["email", "Email"],
  ["phone", "Phone"],
  ["whatsapp", "WhatsApp"],
  ["address", "Registered address"],
  ["facebook", "Facebook URL"],
  ["instagram", "Instagram URL"],
  ["websiteTitle", "Website title"],
] as const;

export function Settings() {
  const {
    register,
    handleSubmit,
    formState: { isDirty, isSubmitting },
  } = useForm({
    defaultValues: {
      companyName: mockSettings.companyName,
      tagline: mockSettings.tagline,
      email: mockSettings.email,
      phone: mockSettings.phone,
      whatsapp: mockSettings.whatsapp,
      address: mockSettings.address,
      facebook: mockSettings.facebook || "",
      instagram: mockSettings.instagram || "",
      websiteTitle: mockSettings.websiteTitle,
      websiteDescription: mockSettings.websiteDescription,
    },
  });
  const submit = (values: Record<string, string>) => {
    localStorage.setItem("agency_settings", JSON.stringify(values));
    toast.success("Settings saved in this browser");
  };
  return (
    <form onSubmit={handleSubmit(submit)} className="max-w-4xl">
      <div className="mb-6">
        <p className="text-sm text-text-secondary">
          Public website configuration
        </p>
        <h2 className="mt-1 text-2xl font-bold text-navy">Settings</h2>
      </div>
      <div className={`${panel} p-5 sm:p-7`}>
        <div className="border-b border-border pb-4">
          <h3 className="font-bold text-navy">Company information</h3>
          <p className="mt-1 text-sm text-text-secondary">
            Update the contact details and brand copy displayed on the public
            site.
          </p>
        </div>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {settingsFields.map(([name, label]) => (
            <label key={name} className="form-label">
              {label}
              <input className="form-input mt-2" {...register(name)} />
            </label>
          ))}
          <label className="form-label sm:col-span-2">
            Website description
            <textarea
              rows={3}
              className="form-textarea mt-2"
              {...register("websiteDescription")}
            />
          </label>
        </div>
        <button
          className={`${primary} mt-6`}
          disabled={!isDirty || isSubmitting}
        >
          Save settings
        </button>
      </div>
      <p className="mt-3 text-xs text-text-secondary">
        These settings are saved locally for this browser in demo mode. A
        connected backend is required for shared production settings.
      </p>
    </form>
  );
}
