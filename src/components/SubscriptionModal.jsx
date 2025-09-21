import React from 'react'
import { X, Check, Crown, Star, Zap } from 'lucide-react'
import { useUser } from '../contexts/UserContext'

const SubscriptionModal = ({ onClose }) => {
  const { user, updateSubscription } = useUser()

  const plans = [
    {
      name: 'Basic',
      price: '$10',
      period: '/month',
      icon: Star,
      features: [
        '10 essays per month',
        'AI outline generator',
        'Basic grammar checking',
        'Email support'
      ],
      limitations: [
        'Limited paragraph generation',
        'Basic paraphrasing',
        'No priority support'
      ]
    },
    {
      name: 'Pro',
      price: '$25',
      period: '/month',
      icon: Zap,
      popular: true,
      features: [
        'Unlimited essays',
        'Advanced AI features',
        'Full grammar & style checker',
        'Advanced paraphrasing',
        'Priority email support',
        'Export to multiple formats'
      ],
      limitations: []
    },
    {
      name: 'Premium',
      price: '$50',
      period: '/month',
      icon: Crown,
      features: [
        'Everything in Pro',
        'Priority support (24/7)',
        'Plagiarism checker integration',
        'Advanced AI models',
        'Team collaboration',
        'API access',
        'Custom templates'
      ],
      limitations: []
    }
  ]

  const handleSelectPlan = (planName) => {
    updateSubscription(planName)
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <div className="bg-surface rounded-lg shadow-modal max-w-4xl w-full max-h-[90vh] overflow-y-auto animate-slide-up">
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h2 className="text-xl font-semibold text-text">Choose Your Plan</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-bg rounded-md transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {plans.map((plan) => {
              const Icon = plan.icon
              const isCurrentPlan = user?.subscriptionTier === plan.name
              
              return (
                <div
                  key={plan.name}
                  className={`relative rounded-lg border-2 p-6 ${
                    plan.popular
                      ? 'border-primary bg-primary/5'
                      : isCurrentPlan
                      ? 'border-accent bg-accent/5'
                      : 'border-border bg-surface'
                  }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="bg-primary text-white px-3 py-1 rounded-full text-xs font-medium">
                        Most Popular
                      </span>
                    </div>
                  )}
                  
                  {isCurrentPlan && (
                    <div className="absolute -top-3 right-4">
                      <span className="bg-accent text-white px-3 py-1 rounded-full text-xs font-medium">
                        Current Plan
                      </span>
                    </div>
                  )}

                  <div className="text-center mb-6">
                    <Icon className={`h-8 w-8 mx-auto mb-3 ${
                      plan.popular ? 'text-primary' : 'text-accent'
                    }`} />
                    <h3 className="text-lg font-semibold text-text mb-2">{plan.name}</h3>
                    <div className="text-3xl font-bold text-text">
                      {plan.price}
                      <span className="text-base font-normal text-text/60">{plan.period}</span>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    {plan.features.map((feature, index) => (
                      <div key={index} className="flex items-start space-x-2">
                        <Check className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-text">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={() => handleSelectPlan(plan.name)}
                    disabled={isCurrentPlan}
                    className={`w-full py-2 px-4 rounded-md font-medium transition-colors ${
                      isCurrentPlan
                        ? 'bg-bg text-text/50 cursor-not-allowed'
                        : plan.popular
                        ? 'bg-primary text-white hover:bg-primary/90'
                        : 'bg-accent text-white hover:bg-accent/90'
                    }`}
                  >
                    {isCurrentPlan ? 'Current Plan' : `Upgrade to ${plan.name}`}
                  </button>
                </div>
              )
            })}
          </div>

          <div className="mt-8 text-center">
            <p className="text-sm text-text/60">
              All plans include a 7-day free trial. Cancel anytime. No hidden fees.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SubscriptionModal