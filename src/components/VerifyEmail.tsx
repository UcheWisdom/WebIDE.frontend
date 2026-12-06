
import { useState, type FormEvent } from "react";
import { Code2 } from "lucide-react";
import {
  verifyEmail,
  resendOtp,
} from "../services/authService";

interface VerifyEmailProps {
  email: string;
  onVerificationSuccess: () => void;
  onSwitchToLogin: () => void;
}

function VerifyEmail({
  email,
  onVerificationSuccess,
  onSwitchToLogin,
}: VerifyEmailProps) {
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");
    setMessage("");

    if (!/^\d{6}$/.test(otp)) {
      setError("Enter the six-digit verification code.");
      return;
    }

    setIsSubmitting(true);

    try {
      await verifyEmail({ email, otp });
      onVerificationSuccess();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Verification failed."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResend = async () => {
    setError("");
    setMessage("");
    setIsResending(true);

    try {
      const response = await resendOtp(email);
      setMessage(response.message || "A new verification code has been sent.");
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Could not resend the code."
      );
    } finally {
      setIsResending(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <Code2 size={36} />
          <h1>CodeSpace</h1>
        </div>

        <h2>Verify your email</h2>
        <p>
          Enter the six-digit code sent to <strong>{email}</strong>.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="verification-code">Verification code</label>
          <input
            id="verification-code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            value={otp}
            onChange={(event) =>
              setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))
            }
            placeholder="000000"
            required
          />

          {error && <div className="auth-error">{error}</div>}
          {message && <div className="auth-success">{message}</div>}

          <button
            type="submit"
            className="auth-submit"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Verifying..." : "Verify email"}
          </button>
        </form>

        <div className="auth-footer">
          Didn't receive the code?{" "}
          <button
            type="button"
            onClick={handleResend}
            disabled={isResending}
          >
            {isResending ? "Sending..." : "Resend code"}
          </button>
        </div>

        <div className="auth-footer">
          <button type="button" onClick={onSwitchToLogin}>
            Back to sign in
          </button>
        </div>
      </div>
    </main>
  );
}

export default VerifyEmail;
