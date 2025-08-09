import { useState } from "react";
import { Mail, User, CheckCircle, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { validateLeadForm, ValidationError } from "@/lib/validation";
import { useLeadStore } from "@/lib/lead-store";

type FormState = {
  name: string;
  email: string;
  industry: string;
};

const DEFAULT_FORM_STATE: FormState = {
  name: "",
  email: "",
  industry: "",
};

const INDUSTRIES = [
  { value: "technology", label: "Technology" },
  { value: "healthcare", label: "Healthcare" },
  { value: "finance", label: "Finance" },
  { value: "education", label: "Education" },
  { value: "retail", label: "Retail & E-commerce" },
  { value: "manufacturing", label: "Manufacturing" },
  { value: "consulting", label: "Consulting" },
  { value: "other", label: "Other" },
];

const API_CONFIG = {
  url: "https://ytyopyznqpnylebzibby.supabase.co/functions/v1/clever-task",
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl0eW9weXpucXBueWxlYnppYmJ5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ1NTI3NTUsImV4cCI6MjA3MDEyODc1NX0.nr9WV_ybqZ6PpWT6GjAQm0Bsdr-Q5IejEhToV34VY4E`,
  },
};

const FormSubmissionResult = ({
  count,
  onReset,
}: {
  count: number;
  onReset: () => void;
}) => (
  <div className="max-w-md mx-auto">
    <div className="bg-gradient-card p-8 rounded-2xl shadow-card border border-border backdrop-blur-sm animate-slide-up text-center">
      <div className="mb-6">
        <div className="mx-auto w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center shadow-glow animate-glow">
          <CheckCircle className="w-10 h-10 text-primary-foreground" />
        </div>
      </div>

      <h2 className="text-3xl font-bold mb-3">Welcome aboard! 🎉</h2>
      <p className="text-muted-foreground mb-2">
        Thanks for joining! We'll be in touch soon.
      </p>
      <p className="text-sm text-accent mb-8">
        You're #{count} in this session
      </p>

      <div className="space-y-4">
        <div className="p-4 bg-accent/10 rounded-lg border border-accent/20">
          <p className="text-sm">
            💡 <strong>What's next?</strong>
            <br />
            We'll send you exclusive updates and behind-the-scenes content.
          </p>
        </div>

        <Button
          onClick={onReset}
          variant="outline"
          className="w-full group border-border hover:bg-accent/10"
        >
          Submit Another Lead
          <User className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" />
        </Button>
      </div>

      <div className="mt-6 pt-6 border-t border-border">
        <p className="text-xs text-muted-foreground">
          Follow our journey on social media
        </p>
      </div>
    </div>
  </div>
);

const FormInputWithIcon = ({
  Icon,
  field,
  value,
  placeholder,
  error,
  onChange,
  type = "text",
}: {
  Icon: React.ComponentType<{ className?: string }>;
  field: keyof FormState;
  value: string;
  placeholder: string;
  error?: string;
  onChange: (field: keyof FormState, value: string) => void;
  type?: string;
}) => (
  <div className="space-y-2">
    <div className="relative">
      <Icon className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
      <Input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(field, e.target.value)}
        className={`pl-10 h-12 ${
          error ? "border-destructive" : "focus:border-accent focus:shadow-glow"
        }`}
      />
    </div>
    {error && (
      <p className="text-destructive text-sm animate-fade-in">{error}</p>
    )}
  </div>
);

const IndustrySelect = ({
  value,
  error,
  onChange,
}: {
  value: string;
  error?: string;
  onChange: (value: string) => void;
}) => (
  <div className="space-y-2">
    <div className="relative">
      <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground z-10" />
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger
          className={`pl-10 h-12 ${
            error
              ? "border-destructive"
              : "focus:border-accent focus:shadow-glow"
          }`}
        >
          <SelectValue placeholder="Select your industry" />
        </SelectTrigger>
        <SelectContent>
          {INDUSTRIES.map(({ value, label }) => (
            <SelectItem key={value} value={value}>
              {label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
    {error && (
      <p className="text-destructive text-sm animate-fade-in">{error}</p>
    )}
  </div>
);

const LeadForm = ({
  formData,
  errors,
  onChange,
  onSubmit,
}: {
  formData: FormState;
  errors: ValidationError[];
  onChange: (field: keyof FormState, value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
}) => {
  const getError = (field: keyof FormState) =>
    errors.find((e) => e.field === field)?.message;

  return (
    <div className="max-w-md mx-auto">
      <div className="bg-gradient-card p-8 rounded-2xl shadow-card border border-border backdrop-blur-sm animate-slide-up">
        <div className="text-center mb-8">
          <div className="mx-auto w-16 h-16 bg-gradient-primary rounded-full flex items-center justify-center mb-4 shadow-glow">
            <Mail className="w-8 h-8 text-primary-foreground" />
          </div>
          <h2 className="text-2xl font-bold mb-2">Join Our Community</h2>
          <p className="text-muted-foreground">
            Be the first to know when we launch
          </p>
        </div>

        <form onSubmit={onSubmit} className="space-y-6">
          <FormInputWithIcon
            Icon={User}
            field="name"
            value={formData.name}
            placeholder="Your name"
            error={getError("name")}
            onChange={onChange}
          />

          <FormInputWithIcon
            Icon={Mail}
            field="email"
            value={formData.email}
            placeholder="your@email.com"
            error={getError("email")}
            onChange={onChange}
            type="email"
          />

          <IndustrySelect
            value={formData.industry}
            error={getError("industry")}
            onChange={(value) => onChange("industry", value)}
          />

          <Button
            type="submit"
            className="w-full h-12 bg-gradient-primary font-semibold shadow-glow hover:shadow-[0_0_60px_hsl(210_100%_60%/0.3)] hover:scale-[1.02]"
          >
            <CheckCircle className="w-5 h-5 mr-2" />
            Get Early Access
          </Button>

          <p className="text-xs text-muted-foreground text-center mt-6">
            By submitting, you agree to receive updates
          </p>
        </form>
      </div>
    </div>
  );
};

export const LeadCaptureForm = () => {
  const [formState, setFormState] = useState<FormState>(DEFAULT_FORM_STATE);
  const [errors, setErrors] = useState<ValidationError[]>([]);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const { leads, addLead } = useLeadStore();

  const handleFieldChange = (field: keyof FormState, value: string) => {
    setFormState((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => prev.filter((e) => e.field !== field));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const validationErrors = validateLeadForm(formState);
    setErrors(validationErrors);

    if (validationErrors.length > 0) return;

    try {
      const response = await fetch(API_CONFIG.url, {
        method: "POST",
        headers: API_CONFIG.headers,
        body: JSON.stringify(formState),
      });

      if (!response.ok) throw new Error("Submission failed");

      await addLead({
        ...formState,
        submitted_at: new Date().toISOString(),
      });

      setIsSubmitted(true);
      setFormState(DEFAULT_FORM_STATE);
    } catch (error) {
      console.error("Submission error:", error);
    }
  };

  return isSubmitted ? (
    <FormSubmissionResult
      count={leads.length}
      onReset={() => setIsSubmitted(false)}
    />
  ) : (
    <LeadForm
      formData={formState}
      errors={errors}
      onChange={handleFieldChange}
      onSubmit={handleSubmit}
    />
  );
};
