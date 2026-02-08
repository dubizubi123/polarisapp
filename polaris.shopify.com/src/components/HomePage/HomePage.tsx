import Link from 'next/link';
import PageMeta from '../PageMeta';
import styles from './HomePage.module.scss';
import Icon from '../Icon';
import {ArrowRightIcon} from '@shopify/polaris-icons';

interface Props {}

function HomePage({}: Props) {
  return (
    <div className={styles.LandingPage}>
      <PageMeta description="A starter kit for reimagining commerce." />

      <section className={styles.Hero}>
        <div className={styles.Container}>
          <div className={styles.Text}>
            <h1>
              <span>Build.</span> <span>Contribute.</span> <span>Evolve.</span>
            </h1>
            <p>
              Shape the merchant experience for Shopify’s core product, the
              admin.
            </p>
            <div className={styles.HeroActions}>
              <Link href="/signup" className={styles.PrimaryButton}>
                Get Started
                <Icon source={ArrowRightIcon} />
              </Link>
              <Link href="/demo" className={styles.SecondaryButton}>
                View Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.Features}>
        <div className={styles.Container}>
          <h2>Why Choose Us?</h2>
          <div className={styles.Grid}>
            <div className={styles.FeatureCard}>
              <h3>Analytics</h3>
              <p>Real-time insights to power your growth.</p>
            </div>
            <div className={styles.FeatureCard}>
              <h3>Automation</h3>
              <p>Save time with powerful automation tools.</p>
            </div>
            <div className={styles.FeatureCard}>
              <h3>Integration</h3>
              <p>Connect seamlessly with your favorite apps.</p>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.Testimonials}>
        <div className={styles.Container}>
          <h2>Trusted by Industry Leaders</h2>
          <div className={styles.Grid}>
            <div className={styles.TestimonialCard}>
              <blockquote>&quot;This platform transformed our business.&quot;</blockquote>
              <cite>- Jane Doe, CEO</cite>
            </div>
            <div className={styles.TestimonialCard}>
              <blockquote>&quot;The best tool we&apos;ve used in years.&quot;</blockquote>
              <cite>- John Smith, CTO</cite>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.Pricing}>
        <div className={styles.Container}>
          <h2>Simple Pricing</h2>
          <div className={styles.Grid}>
            <div className={styles.PricingCard}>
              <h3>Starter</h3>
              <div className={styles.Price}>$29</div>
              <ul>
                <li>Basic Features</li>
                <li>Email Support</li>
              </ul>
              <Link href="/signup" className={styles.PricingButton}>
                Choose Starter
              </Link>
            </div>
            <div className={`${styles.PricingCard} ${styles.Highlight}`}>
              <h3>Pro</h3>
              <div className={styles.Price}>$99</div>
              <ul>
                <li>Advanced Features</li>
                <li>Priority Support</li>
              </ul>
              <Link href="/signup" className={styles.PricingButton}>
                Choose Pro
              </Link>
            </div>
            <div className={styles.PricingCard}>
              <h3>Enterprise</h3>
              <div className={styles.Price}>Custom</div>
              <ul>
                <li>All Features</li>
                <li>Dedicated Account Manager</li>
              </ul>
              <Link href="/contact" className={styles.PricingButton}>
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      <footer className={styles.Footer}>
        <div className={styles.Container}>
          <p>&copy; {new Date().getFullYear()} Your SaaS Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

export default HomePage;
