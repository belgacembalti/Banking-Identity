import React, { useState } from 'react';
import { ArrowLeft, Mail, Lock, Shield, Zap, Eye, Users } from 'lucide-react';
import { motion } from 'motion/react';
import { Button } from '../design-system/Button';
import { Input } from '../design-system/Input';
import { Card } from '../design-system/Card';
import { PasswordStrength } from '../design-system/PasswordStrength';
import { Toggle } from '../design-system/Toggle';

interface RegisterPageProps {
  onNavigate: (page: string) => void;
}

export function RegisterPage({ onNavigate }: RegisterPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [enableBiometric, setEnableBiometric] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleRegister = () => {
    setLoading(true);
    setTimeout(() => {
      if (enableBiometric) {
        onNavigate('biometric-onboarding');
      } else {
        onNavigate('dashboard');
      }
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-navy-900 via-navy-800 to-primary-900 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 -right-40 w-96 h-96 bg-electric-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute -bottom-40 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1.3, 1, 1.3],
            opacity: [0.6, 0.3, 0.6],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>

      <div className="max-w-6xl w-full grid lg:grid-cols-2 gap-8 items-center relative z-10">
        {/* Left Side - Benefits */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="hidden lg:block text-white space-y-8"
        >
          <div>
            <button
              onClick={() => onNavigate('landing')}
              className="flex items-center gap-2 text-gray-300 hover:text-white mb-8 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to home
            </button>
            
            <div className="mb-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-to-br from-success-400 to-electric-500 rounded-2xl flex items-center justify-center shadow-xl">
                  <Shield className="w-9 h-9 text-white" />
                </div>
                <div>
                  <h1 className="text-white mb-1">Join SecureBank</h1>
                  <p className="text-gray-300">Create your secure account in minutes</p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="flex items-start gap-4 p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10"
            >
              <div className="w-12 h-12 bg-success-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Zap className="w-6 h-6 text-success-400" />
              </div>
              <div>
                <h4 className="text-white mb-1">Instant Setup</h4>
                <p className="text-sm text-gray-300">Get started in under 2 minutes with our streamlined onboarding</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-start gap-4 p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10"
            >
              <div className="w-12 h-12 bg-primary-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Eye className="w-6 h-6 text-primary-400" />
              </div>
              <div>
                <h4 className="text-white mb-1">Advanced Biometrics</h4>
                <p className="text-sm text-gray-300">State-of-the-art facial recognition with liveness detection</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="flex items-start gap-4 p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10"
            >
              <div className="w-12 h-12 bg-electric-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Shield className="w-6 h-6 text-electric-400" />
              </div>
              <div>
                <h4 className="text-white mb-1">Zero-Knowledge Security</h4>
                <p className="text-sm text-gray-300">Your data is encrypted end-to-end, we never see your information</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-start gap-4 p-4 bg-white/5 backdrop-blur-sm rounded-xl border border-white/10"
            >
              <div className="w-12 h-12 bg-warning-500/20 rounded-lg flex items-center justify-center flex-shrink-0">
                <Users className="w-6 h-6 text-warning-400" />
              </div>
              <div>
                <h4 className="text-white mb-1">Trusted Community</h4>
                <p className="text-sm text-gray-300">Join 100,000+ users who trust us with their security</p>
              </div>
            </motion.div>
          </div>

          <div className="pt-8 border-t border-white/10">
            <div className="flex items-center gap-6">
              <div>
                <div className="text-2xl text-white mb-1">99.99%</div>
                <p className="text-sm text-gray-400">Uptime</p>
              </div>
              <div className="w-px h-12 bg-white/10"></div>
              <div>
                <div className="text-2xl text-white mb-1">&lt; 200ms</div>
                <p className="text-sm text-gray-400">Response Time</p>
              </div>
              <div className="w-px h-12 bg-white/10"></div>
              <div>
                <div className="text-2xl text-white mb-1">A+</div>
                <p className="text-sm text-gray-400">Security Rating</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right Side - Registration Form */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="backdrop-blur-xl bg-white/95 dark:bg-navy-800/95 border-white/20 shadow-2xl">
            <div className="lg:hidden mb-6">
              <button
                onClick={() => onNavigate('landing')}
                className="flex items-center gap-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white mb-4"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to home
              </button>
            </div>

            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-success-500 to-success-600 rounded-2xl mb-4 shadow-lg">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-navy-900 dark:text-white mb-2">Create Account</h2>
              <p className="text-gray-600 dark:text-gray-400">
                Start your secure banking journey
              </p>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleRegister(); }} className="space-y-5">
              <Input
                label="Email Address"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                icon={<Mail className="w-5 h-5" />}
                helperText="We'll send a verification code to this email"
                required
              />

              <div>
                <Input
                  label="Password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  icon={<Lock className="w-5 h-5" />}
                  helperText="Minimum 8 characters with mixed case and numbers"
                  required
                />
                <PasswordStrength password={password} />
              </div>

              <Input
                label="Confirm Password"
                type="password"
                placeholder="••••••••"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                icon={<Lock className="w-5 h-5" />}
                error={confirmPassword && password !== confirmPassword ? 'Passwords do not match' : undefined}
                required
              />

              <div className="p-5 bg-gradient-to-br from-primary-50 via-electric-50 to-success-50 dark:from-primary-900/20 dark:via-electric-900/20 dark:to-success-900/20 rounded-xl border-2 border-primary-200 dark:border-primary-800">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-electric-500 rounded-lg flex items-center justify-center flex-shrink-0">
                      <Eye className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <h4 className="text-navy-900 dark:text-white mb-1">Enable Biometric Authentication</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Secure your account with Face ID for faster, safer login
                      </p>
                    </div>
                  </div>
                  <Toggle
                    enabled={enableBiometric}
                    onChange={setEnableBiometric}
                  />
                </div>
                {enableBiometric && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="pt-3 border-t border-primary-200 dark:border-primary-800"
                  >
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      ✓ Faster login experience<br />
                      ✓ Enhanced security with liveness detection<br />
                      ✓ No passwords to remember
                    </p>
                  </motion.div>
                )}
              </div>

              <div className="text-xs text-gray-600 dark:text-gray-400 space-y-2">
                <label className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    required
                    className="mt-0.5 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span>
                    I agree to the <button type="button" className="text-primary-600 hover:text-primary-700">Terms of Service</button> and <button type="button" className="text-primary-600 hover:text-primary-700">Privacy Policy</button>
                  </span>
                </label>
                <label className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    className="mt-0.5 rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span>
                    Send me security updates and product news
                  </span>
                </label>
              </div>

              <Button
                type="submit"
                variant="primary"
                size="lg"
                fullWidth
                loading={loading}
                disabled={!email || !password || password !== confirmPassword}
              >
                Create Secure Account
              </Button>
            </form>

            <div className="mt-8 pt-6 border-t border-gray-200 dark:border-navy-700 text-center">
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Already have an account?{' '}
                <button
                  onClick={() => onNavigate('login')}
                  className="text-primary-600 hover:text-primary-700 transition-colors"
                >
                  Sign in
                </button>
              </p>
            </div>
          </Card>

          {/* Security Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-6 flex justify-center gap-3"
          >
            <div className="inline-flex items-center gap-2 px-3 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <Shield className="w-4 h-4 text-success-400" />
              <span className="text-xs text-white">SSL Secured</span>
            </div>
            <div className="inline-flex items-center gap-2 px-3 py-2 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
              <Lock className="w-4 h-4 text-primary-400" />
              <span className="text-xs text-white">GDPR Compliant</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}