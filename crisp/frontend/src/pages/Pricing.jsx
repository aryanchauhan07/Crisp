import { useState } from 'react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.svg';

export default function Pricing() {
  const [billingCycle, setBillingCycle] = useState('monthly');

  const plans = [
    {
      name: 'Free',
      price: { monthly: 0, yearly: 0 },
      description: 'Perfect for getting started with AI-powered nutrition tracking',
      features: [
        'Basic calorie tracking',
        '5 AI chat messages per day',
        'Manual food entry',
        'Daily macro goals',
        'Basic progress tracking',
        'Mobile responsive design'
      ],
      cta: 'Get Started',
      popular: false,
      gradient: 'from-gray-500 to-gray-600'
    },
    {
      name: 'Pro',
      price: { monthly: 9.99, yearly: 99 },
      description: 'Advanced features for serious fitness enthusiasts',
      features: [
        'Everything in Free',
        'Unlimited AI chat messages',
        'Photo-based food logging',
        'Advanced nutrition insights',
        'Weekly & monthly analytics',
        'TDEE calculator',
        'Custom macro planning',
        'Priority support'
      ],
      cta: 'Go Pro',
      popular: true,
      gradient: 'from-accent to-lime-400'
    },
    {
      name: 'Ultra',
      price: { monthly: 19.99, yearly: 199 },
      description: 'Ultimate package for teams and professionals',
      features: [
        'Everything in Pro',
        'Team collaboration (up to 10 members)',
        'Advanced AI meal planning',
        'Personalized workout suggestions',
        'Integration with fitness devices',
        'Export data & reports',
        'Dedicated account manager',
        'White-label options',
        'API access'
      ],
      cta: 'Go Ultra',
      popular: false,
      gradient: 'from-purple-500 to-pink-500'
    }
  ];

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ background: 'var(--bg-primary)' }}>
      {/* Animated Background Gradients */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 -right-40 w-96 h-96 rounded-full opacity-10 blur-3xl"
             style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full opacity-10 blur-3xl"
             style={{ background: 'radial-gradient(circle, #8b5cf6 0%, transparent 70%)' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full opacity-5 blur-3xl"
             style={{ background: 'radial-gradient(circle, var(--accent) 0%, transparent 70%)' }}></div>
      </div>

      {/* Simple Navbar */}
      <nav className="relative z-10 glass-card m-6 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link to="/" className="flex items-center">
            <img src={logo} className="h-10 transition-transform hover:scale-105" alt="Crisp AI" />
          </Link>
          <div className="flex items-center gap-4">
            <Link
              to="/login"
              className="px-6 py-2.5 rounded-xl font-medium transition-all hover:bg-white/5"
              style={{ color: 'var(--text-secondary)' }}
            >
              Sign in
            </Link>
            <Link
              to="/login"
              className="btn-primary px-6 py-2.5"
            >
              Get Started
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-16">
        {/* Header */}
        <div className="text-center mb-16 animate-[fadeIn_0.6s_ease]">
          <p className="text-sm font-medium mb-4" style={{ color: 'var(--text-tertiary)', letterSpacing: '0.15em' }}>
            PRICING
          </p>
          <h1 className="text-7xl font-lausanne mb-6" style={{ fontWeight: 300, letterSpacing: '-0.04em' }}>
            <span className="gradient-text">Choose Your Plan</span>
          </h1>
          <p className="text-xl max-w-2xl mx-auto" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
            Transform your fitness journey with AI-powered nutrition tracking.
            <br />Start free, upgrade anytime.
          </p>
        </div>

        {/* Billing Toggle */}
        <div className="flex items-center justify-center gap-4 mb-16 animate-[fadeIn_0.7s_ease]">
          <button
            onClick={() => setBillingCycle('monthly')}
            className={`px-6 py-3 rounded-xl font-medium transition-all ${
              billingCycle === 'monthly'
                ? 'bg-accent text-black'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setBillingCycle('yearly')}
            className={`px-6 py-3 rounded-xl font-medium transition-all relative ${
              billingCycle === 'yearly'
                ? 'bg-accent text-black'
                : 'text-white/60 hover:text-white hover:bg-white/5'
            }`}
          >
            Yearly
            <span className="absolute -top-2 -right-2 bg-gradient-to-r from-accent to-lime-400 text-black text-xs px-2 py-0.5 rounded-full font-bold">
              -17%
            </span>
          </button>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <div
              key={plan.name}
              className={`relative glass-card p-8 transition-all duration-500 hover:scale-105 animate-[fadeIn_0.8s_ease] ${
                plan.popular ? 'border-2 border-accent' : ''
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                  <div className="bg-accent text-black px-6 py-1.5 rounded-full text-xs font-bold tracking-wider">
                    MOST POPULAR
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-lausanne mb-2" style={{ fontWeight: 500 }}>
                  <span className={`bg-gradient-to-r ${plan.gradient} bg-clip-text text-transparent`}>
                    {plan.name}
                  </span>
                </h3>
                <p className="text-sm mb-6" style={{ color: 'var(--text-tertiary)' }}>
                  {plan.description}
                </p>

                {/* Price */}
                <div className="mb-6">
                  <div className="flex items-baseline justify-center gap-2">
                    <span className="text-5xl font-lausanne" style={{ fontWeight: 300 }}>
                      <span className="gradient-text">
                        ${billingCycle === 'monthly' ? plan.price.monthly : (plan.price.yearly / 12).toFixed(2)}
                      </span>
                    </span>
                    <span className="text-sm" style={{ color: 'var(--text-tertiary)' }}>
                      /month
                    </span>
                  </div>
                  {billingCycle === 'yearly' && plan.price.yearly > 0 && (
                    <p className="text-xs mt-2" style={{ color: 'var(--text-secondary)' }}>
                      Billed ${plan.price.yearly}/year
                    </p>
                  )}
                </div>

                {/* CTA Button */}
                <Link
                  to="/login"
                  className={`block w-full py-4 rounded-xl font-medium transition-all ${
                    plan.popular
                      ? 'btn-primary'
                      : 'glass-card hover:bg-white/10'
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>

              {/* Features */}
              <div className="space-y-4">
                {plan.features.map((feature, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <svg
                      className="w-5 h-5 mt-0.5 flex-shrink-0"
                      style={{ color: plan.popular ? 'var(--accent)' : 'var(--text-secondary)' }}
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    <span className="text-sm" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
                      {feature}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto glass-card p-10 animate-[fadeIn_0.9s_ease]">
          <h2 className="text-4xl font-lausanne text-center mb-10" style={{ fontWeight: 300, letterSpacing: '-0.02em' }}>
            <span className="gradient-text">Frequently Asked Questions</span>
          </h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                Can I switch plans anytime?
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
                Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                What payment methods do you accept?
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
                We accept all major credit cards, PayPal, and Apple Pay. All transactions are secure and encrypted.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                Is there a money-back guarantee?
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
                Absolutely! We offer a 30-day money-back guarantee on all paid plans. No questions asked.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                What happens to my data if I cancel?
              </h3>
              <p className="text-sm" style={{ color: 'var(--text-secondary)', fontWeight: 300 }}>
                Your data is yours forever. You can export it anytime, and we'll keep it for 90 days after cancellation.
              </p>
            </div>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="text-center mt-16 animate-[fadeIn_1s_ease]">
          <p className="text-sm mb-4" style={{ color: 'var(--text-tertiary)' }}>
            Still have questions? We're here to help.
          </p>
          <a
            href="mailto:support@crisp-ai.com"
            className="inline-block px-8 py-3 rounded-xl font-medium transition-all hover:bg-white/5"
            style={{ color: 'var(--accent)' }}
          >
            Contact Support →
          </a>
        </div>
      </div>
    </div>
  );
}
