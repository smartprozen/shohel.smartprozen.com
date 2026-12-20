import type { Metadata } from 'next';
import Link from 'next/link';
import { redirect } from 'next/navigation';
import { ArrowLeft, Check, ShieldCheck } from 'lucide-react';
import { BrandMark } from '@/components/BrandMark';
import { LoginForm } from '@/components/admin/LoginForm';
import { getCurrentAdmin } from '@/lib/auth';
import { getSettings } from '@/lib/queries';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Sign in',
};

export default async function LoginPage() {
  const admin = await getCurrentAdmin();
  if (admin) redirect('/admin');

  const settings = getSettings();
  const domain = (process.env.NEXT_PUBLIC_SITE_URL || 'shohel.smartprozen.com').replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <div className="login-page">
      <section className="login-showcase">
        <div className="login-showcase__glow" aria-hidden="true" />
        <Link href="/" className="login-brand">
          <BrandMark size={38} />
          <span>
            {settings.logo_text || 'shohel'}
            <span className="login-brand__dot">.</span>
          </span>
        </Link>

        <div className="login-showcase__copy">
          <span className="login-eyebrow">Portfolio CMS</span>
          <h1>
            Your website.
            <br />
            <span>Your control.</span>
          </h1>
          <p>Update projects, services, skills and every line of text on your portfolio. No code needed.</p>
          <ul className="login-points">
            <li>
              <span>
                <Check size={13} strokeWidth={2.8} />
              </span>
              Edit projects, services and skills
            </li>
            <li>
              <span>
                <Check size={13} strokeWidth={2.8} />
              </span>
              Read messages from the contact form
            </li>
            <li>
              <span>
                <Check size={13} strokeWidth={2.8} />
              </span>
              Change hero, about and contact text
            </li>
          </ul>
        </div>

        <div className="login-showcase__card" aria-hidden="true">
          <div className="login-mini__bar">
            <span />
            <span />
            <span />
            <i>{domain}</i>
          </div>
          <div className="login-mini__body">
            <div>
              <small>Live products</small>
              <strong>03</strong>
            </div>
            <div>
              <small>Services</small>
              <strong>04</strong>
            </div>
            <div>
              <small>Contact form</small>
              <strong>On</strong>
            </div>
          </div>
        </div>

        <Link href="/" className="login-back">
          <ArrowLeft size={15} /> Back to website
        </Link>
      </section>

      <section className="login-panel">
        <div className="login-box">
          <span className="login-box__icon">
            <ShieldCheck size={22} />
          </span>
          <h2>Welcome back</h2>
          <p className="login-box__sub">Sign in with your admin email and password to manage the site.</p>
          <LoginForm />
          <p className="login-help">
            Only the site owner can sign in here. Forgot your password? Ask your developer to reset it on the
            server.
          </p>
        </div>
      </section>
    </div>
  );
}
