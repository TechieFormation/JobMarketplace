import React, { useState, useEffect } from 'react';
import {
  CreditCard,
  CheckCircle2,
  Sparkles,
  Zap,
  ShieldCheck,
  Tag,
  ArrowRight,
  RefreshCw,
  X,
  Lock,
  QrCode,
  Download,
  Clock,
  Check,
  Copy,
  Receipt,
  AlertCircle,
  Building,
} from 'lucide-react';
import { SubscriptionPlan, User, PaymentTransaction } from '../types';
import { apiRequest } from '../lib/api';

interface PricingViewProps {
  currentUser: User | null;
  onOpenAuth: (mode: 'login' | 'register') => void;
  onPaymentComplete?: () => void;
}

export const PricingView: React.FC<PricingViewProps> = ({
  currentUser,
  onOpenAuth,
  onPaymentComplete,
}) => {
  const [plans, setPlans] = useState<SubscriptionPlan[]>([]);
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan | null>(null);
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'annual'>('monthly');
  const [activeTab, setActiveTab] = useState<'plans' | 'transactions'>('plans');

  // Coupons
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<any>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [validatingCoupon, setValidatingCoupon] = useState(false);
  const [referralInput, setReferralInput] = useState('');

  // Transactions
  const [myTransactions, setMyTransactions] = useState<PaymentTransaction[]>([]);
  const [loadingTransactions, setLoadingTransactions] = useState(false);

  // Checkout modal
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [selectedGateway, setSelectedGateway] = useState<'razorpay' | 'cashfree' | 'instamojo' | 'upi_qr'>('razorpay');
  const [processingPayment, setProcessingPayment] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState<any>(null);
  const [copiedVpa, setCopiedVpa] = useState(false);

  useEffect(() => {
    fetchPlans();
    if (currentUser) {
      fetchMyTransactions();
    }
  }, [currentUser]);

  const fetchPlans = async () => {
    const res = await apiRequest('/api/subscriptions/plans');
    if (res.success && Array.isArray(res.plans)) {
      setPlans(res.plans);
      const gold = res.plans.find((p: SubscriptionPlan) => p.name === 'Gold') || res.plans[0];
      setSelectedPlan(gold);
    }
  };

  const fetchMyTransactions = async () => {
    setLoadingTransactions(true);
    const res = await apiRequest('/api/payments/my-history');
    if (res.success && Array.isArray(res.transactions)) {
      setMyTransactions(res.transactions);
    }
    setLoadingTransactions(false);
  };

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    setValidatingCoupon(true);
    setCouponError(null);

    const res = await apiRequest('/api/coupons/validate', {
      method: 'POST',
      body: JSON.stringify({
        code: couponCode,
        amount: getCalculatedBasePrice(selectedPlan),
      }),
    });

    setValidatingCoupon(false);
    if (res.success) {
      setAppliedCoupon(res);
      setCouponError(null);
    } else {
      setCouponError(res.message || 'Invalid coupon');
      setAppliedCoupon(null);
    }
  };

  const getCalculatedBasePrice = (plan: SubscriptionPlan | null) => {
    if (!plan) return 0;
    if (billingCycle === 'annual') {
      // 12 months with 25% discount
      return Math.round(plan.price * 12 * 0.75);
    }
    return plan.price;
  };

  const calculateFinalPrice = () => {
    if (!selectedPlan) return 0;
    let price = getCalculatedBasePrice(selectedPlan);

    if (appliedCoupon) {
      price = Math.max(1, price - appliedCoupon.discountAmount);
    } else if (referralInput.trim()) {
      price = Math.max(1, Math.round(price * 0.8)); // 20% off
    }
    return price;
  };

  const handleStartCheckout = (plan: SubscriptionPlan) => {
    if (!currentUser) {
      onOpenAuth('login');
      return;
    }
    setSelectedPlan(plan);
    setIsCheckingOut(true);
  };

  const handleCompletePayment = async () => {
    if (!selectedPlan || !currentUser) return;
    setProcessingPayment(true);

    const finalAmount = calculateFinalPrice();

    const res = await apiRequest('/api/payments/checkout', {
      method: 'POST',
      body: JSON.stringify({
        planId: selectedPlan.id,
        planName: selectedPlan.name,
        amount: finalAmount,
        currency: 'INR',
        billingCycle,
        gateway: selectedGateway,
        couponCode: appliedCoupon ? appliedCoupon.couponCode || couponCode : undefined,
        referralCode: referralInput.trim() || undefined,
      }),
    });

    setProcessingPayment(false);

    if (res.success) {
      setPaymentSuccess(res.transaction);
      fetchMyTransactions();
      if (onPaymentComplete) onPaymentComplete();
    } else {
      alert(res.message || 'Payment initiation failed. Please try again.');
    }
  };

  const handleCopyVpa = () => {
    navigator.clipboard.writeText('skillora.edu@upi');
    setCopiedVpa(true);
    setTimeout(() => setCopiedVpa(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Top Heading */}
      <div className="text-center max-w-3xl mx-auto mb-8">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-xs font-bold mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Affordable Engineering Student Pricing</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-950 tracking-tight">
          Invest in Your Career with Guaranteed Return
        </h1>
        <p className="text-sm text-slate-600 mt-2">
          Unlock the full 50-Question Master Assessment, authenticated distinction certificates, AI ATS resume scans, and priority alumni job referrals.
        </p>

        {/* Tab Switcher: Plans vs Transactions */}
        <div className="flex items-center justify-center gap-3 mt-6">
          <button
            onClick={() => setActiveTab('plans')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'plans'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            Membership Tiers
          </button>
          <button
            onClick={() => {
              if (!currentUser) {
                onOpenAuth('login');
                return;
              }
              setActiveTab('transactions');
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'transactions'
                ? 'bg-indigo-600 text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-700 hover:bg-slate-50'
            }`}
          >
            <span>My Invoices & Receipts</span>
            {myTransactions.length > 0 && (
              <span className="ml-1.5 px-1.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-black">
                {myTransactions.length}
              </span>
            )}
          </button>
        </div>

        {/* Billing Cycle Toggle (Only on Plans tab) */}
        {activeTab === 'plans' && (
          <div className="inline-flex items-center gap-2 p-1.5 bg-slate-100 rounded-2xl border border-slate-200 mt-5">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                billingCycle === 'monthly'
                  ? 'bg-white text-slate-900 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setBillingCycle('annual')}
              className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                billingCycle === 'annual'
                  ? 'bg-white text-indigo-700 shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <span>Annual Billing</span>
              <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black px-1.5 py-0.2 rounded-full">
                Save 25%
              </span>
            </button>
          </div>
        )}
      </div>

      {/* 1. PLANS TAB */}
      {activeTab === 'plans' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 items-stretch mb-12">
            {plans.map((plan) => {
              const isPopular = plan.name === 'Gold';
              const isPlatinum = plan.name === 'Platinum';
              const basePrice = getCalculatedBasePrice(plan);

              return (
                <div
                  key={plan.id}
                  className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-all relative ${
                    isPopular
                      ? 'bg-white border-2 border-indigo-600 shadow-xl ring-2 ring-indigo-500/20'
                      : isPlatinum
                      ? 'bg-slate-900 text-white border border-slate-800 shadow-lg'
                      : 'bg-white border border-slate-200 shadow-xs'
                  }`}
                >
                  {isPopular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-indigo-600 text-white text-[11px] font-black tracking-wider uppercase px-3 py-0.5 rounded-full shadow-md">
                      Most Popular
                    </div>
                  )}

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <h3 className={`text-xl font-black ${isPlatinum ? 'text-white' : 'text-slate-950'}`}>
                          {plan.name}
                        </h3>
                        <p className={`text-xs ${isPlatinum ? 'text-slate-400' : 'text-slate-500'}`}>
                          {plan.description}
                        </p>
                      </div>
                      <div
                        className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          isPlatinum
                            ? 'bg-amber-400 text-slate-950'
                            : isPopular
                            ? 'bg-indigo-50 text-indigo-600'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {isPlatinum ? <Zap className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
                      </div>
                    </div>

                    <div className="mb-6 flex items-baseline gap-1">
                      <span className="text-3xl sm:text-4xl font-black tracking-tight">₹{basePrice}</span>
                      <span className={`text-xs font-semibold ${isPlatinum ? 'text-slate-400' : 'text-slate-500'}`}>
                        /{billingCycle === 'annual' ? 'year' : 'month'}
                      </span>
                    </div>

                    <ul className="space-y-3 mb-8 text-xs">
                      {plan.features.map((feat, i) => (
                        <li key={i} className="flex items-start gap-2.5">
                          <CheckCircle2
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isPlatinum ? 'text-amber-400' : 'text-indigo-600'
                            }`}
                          />
                          <span className={isPlatinum ? 'text-slate-300' : 'text-slate-700'}>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <button
                      onClick={() => handleStartCheckout(plan)}
                      className={`w-full py-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 shadow-xs ${
                        isPopular
                          ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-200'
                          : isPlatinum
                          ? 'bg-amber-400 hover:bg-amber-300 text-slate-950 font-black'
                          : 'bg-slate-100 hover:bg-slate-200 text-slate-900 border border-slate-200'
                      }`}
                    >
                      <span>Upgrade to {plan.name}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <p className={`text-[11px] text-center mt-2 ${isPlatinum ? 'text-slate-400' : 'text-slate-400'}`}>
                      Zero hidden fees • Instant Activation
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Supported Gateways Banner */}
          <div className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
            <div className="flex items-center gap-3">
              <ShieldCheck className="w-6 h-6 text-indigo-600 shrink-0" />
              <div>
                <strong className="text-slate-900 font-bold block">Enterprise Payment Gateways Supported</strong>
                <p className="text-slate-500">Pay securely in INR via Razorpay, Cashfree, Instamojo, or instant UPI QR.</p>
              </div>
            </div>
            <div className="flex items-center gap-2 font-bold text-slate-600 flex-wrap">
              <span className="px-2.5 py-1 bg-slate-100 rounded-lg border border-slate-200 text-[11px]">Razorpay</span>
              <span className="px-2.5 py-1 bg-slate-100 rounded-lg border border-slate-200 text-[11px]">Cashfree</span>
              <span className="px-2.5 py-1 bg-slate-100 rounded-lg border border-slate-200 text-[11px]">Instamojo</span>
              <span className="px-2.5 py-1 bg-indigo-50 text-indigo-700 rounded-lg border border-indigo-200 text-[11px]">UPI / GPay / PhonePe</span>
            </div>
          </div>
        </>
      )}

      {/* 2. TRANSACTIONS TAB */}
      {activeTab === 'transactions' && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs">
            <h2 className="text-lg font-bold text-slate-900 mb-1 flex items-center gap-2">
              <Receipt className="w-5 h-5 text-indigo-600" />
              <span>Official Student Invoices & Payment Ledger</span>
            </h2>
            <p className="text-xs text-slate-500 mb-6">
              Download tax receipts and reference transaction numbers for campus placement expense reimbursement.
            </p>

            {loadingTransactions ? (
              <div className="py-12 text-center">
                <div className="w-8 h-8 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-3" />
                <p className="text-xs font-bold text-slate-500">Retrieving ledger...</p>
              </div>
            ) : myTransactions.length === 0 ? (
              <div className="text-center py-12 bg-slate-50 rounded-xl border border-slate-100">
                <CreditCard className="w-8 h-8 text-slate-300 mx-auto mb-2" />
                <p className="text-xs font-bold text-slate-700">No payment transactions found</p>
                <p className="text-[11px] text-slate-400 mt-1">When you upgrade or purchase an assessment tier, your invoice will appear here.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                    <tr>
                      <th className="p-3">Invoice / Order ID</th>
                      <th className="p-3">Plan Details</th>
                      <th className="p-3">Gateway</th>
                      <th className="p-3">Date</th>
                      <th className="p-3">Amount</th>
                      <th className="p-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium text-slate-700">
                    {myTransactions.map((tx) => (
                      <tr key={tx.id} className="hover:bg-slate-50/50">
                        <td className="p-3 font-mono text-[11px] font-bold text-indigo-600">
                          {tx.invoiceNumber || tx.orderId}
                        </td>
                        <td className="p-3 font-bold text-slate-900">
                          {tx.planName} Tier ({tx.billingCycle})
                        </td>
                        <td className="p-3 uppercase text-[10px] font-bold text-slate-500">
                          {tx.gateway}
                        </td>
                        <td className="p-3 text-slate-500">
                          {new Date(tx.createdAt).toLocaleDateString()}
                        </td>
                        <td className="p-3 font-bold text-slate-900">
                          ₹{tx.amount}
                        </td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200">
                            {tx.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CHECKOUT MODAL */}
      {isCheckingOut && selectedPlan && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl relative my-8">
            <button
              onClick={() => {
                setIsCheckingOut(false);
                setPaymentSuccess(null);
              }}
              className="absolute right-5 top-5 p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {paymentSuccess ? (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-sm">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-slate-950">Payment Successful!</h2>
                  <p className="text-xs text-slate-600 mt-1">
                    Your {paymentSuccess.planName} membership is active. Order ID: <span className="font-mono font-bold text-indigo-600">{paymentSuccess.orderId}</span>
                  </p>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-xs text-left space-y-2">
                  <div className="flex justify-between">
                    <span className="text-slate-500">Invoice Number:</span>
                    <span className="font-mono font-bold text-slate-800">{paymentSuccess.invoiceNumber}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Amount Charged:</span>
                    <span className="font-bold text-slate-900">₹{paymentSuccess.amount} INR</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500">Gateway Reference:</span>
                    <span className="font-mono text-slate-700">{paymentSuccess.gatewayReference}</span>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setIsCheckingOut(false);
                    setPaymentSuccess(null);
                    setActiveTab('transactions');
                  }}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold shadow-xs cursor-pointer"
                >
                  View My Transaction Ledger
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                <div>
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-indigo-50 text-indigo-700 text-[11px] font-bold mb-2">
                    <Lock className="w-3.5 h-3.5" />
                    <span>256-Bit SSL Encrypted Indian Gateway</span>
                  </div>
                  <h2 className="text-xl font-black text-slate-950">
                    Order Summary: {selectedPlan.name} Plan
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Billing Cycle: {billingCycle === 'annual' ? 'Annual (Saved 25%)' : 'Monthly'}
                  </p>
                </div>

                {/* Gateway Selector */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2">
                    Select Indian Payment Gateway
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'razorpay', label: 'Razorpay', sub: 'Cards, UPI, NetBanking' },
                      { id: 'cashfree', label: 'Cashfree', sub: 'Instant Zero-Fee UPI' },
                      { id: 'instamojo', label: 'Instamojo', sub: 'Direct Bank Checkout' },
                      { id: 'upi_qr', label: 'Direct UPI QR', sub: 'Scan with any UPI App' },
                    ].map((gw) => (
                      <button
                        key={gw.id}
                        type="button"
                        onClick={() => setSelectedGateway(gw.id as any)}
                        className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                          selectedGateway === gw.id
                            ? 'border-indigo-600 bg-indigo-50/70 ring-1 ring-indigo-600'
                            : 'border-slate-200 bg-white hover:border-slate-300'
                        }`}
                      >
                        <strong className="block text-xs font-bold text-slate-900">{gw.label}</strong>
                        <span className="text-[10px] text-slate-500 leading-tight">{gw.sub}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* UPI QR Display if UPI selected */}
                {selectedGateway === 'upi_qr' && (
                  <div className="p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100 text-center space-y-3">
                    <div className="w-28 h-28 bg-white p-2 rounded-xl border border-indigo-200 mx-auto flex items-center justify-center shadow-xs">
                      <QrCode className="w-24 h-24 text-indigo-900" />
                    </div>
                    <div className="flex items-center justify-center gap-2 text-xs">
                      <span className="text-slate-600">VPA: <strong>skillora.edu@upi</strong></span>
                      <button
                        type="button"
                        onClick={handleCopyVpa}
                        className="text-indigo-600 hover:text-indigo-800 font-bold flex items-center gap-1 cursor-pointer"
                      >
                        {copiedVpa ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedVpa ? 'Copied' : 'Copy'}</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Coupon Code Input */}
                <form onSubmit={handleApplyCoupon} className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
                      placeholder="Coupon (e.g. FLAT50, FRESHER20)"
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs font-mono uppercase focus:outline-none focus:border-indigo-600"
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={validatingCoupon}
                    className="px-4 py-2 bg-slate-900 text-white rounded-xl text-xs font-bold cursor-pointer hover:bg-slate-800 disabled:opacity-50 shrink-0"
                  >
                    {validatingCoupon ? '...' : 'Apply'}
                  </button>
                </form>

                {couponError && (
                  <p className="text-[11px] text-rose-600 font-semibold">{couponError}</p>
                )}
                {appliedCoupon && (
                  <p className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Coupon applied! You saved ₹{appliedCoupon.discountAmount}.</span>
                  </p>
                )}

                {/* Price Breakdown */}
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>Base Tier Price:</span>
                    <span>₹{getCalculatedBasePrice(selectedPlan)}</span>
                  </div>
                  {appliedCoupon && (
                    <div className="flex justify-between text-emerald-700 font-bold">
                      <span>Discount:</span>
                      <span>- ₹{appliedCoupon.discountAmount}</span>
                    </div>
                  )}
                  <div className="pt-2 border-t border-slate-200 flex justify-between text-sm font-black text-slate-950">
                    <span>Total Payable (INR):</span>
                    <span>₹{calculateFinalPrice()}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCompletePayment}
                  disabled={processingPayment}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black shadow-xs cursor-pointer flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {processingPayment ? (
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Lock className="w-3.5 h-3.5" />
                      <span>Pay ₹{calculateFinalPrice()} via {selectedGateway.toUpperCase()}</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
