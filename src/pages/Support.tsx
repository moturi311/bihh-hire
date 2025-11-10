import { useState } from 'react'
import { HelpCircle, Send, ChevronDown, ChevronUp, Paperclip } from 'lucide-react'
import Button from '../components/Button'
import Card from '../components/Card'
import Input from '../components/Input'

export default function Support() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [formData, setFormData] = useState({
    subject: '',
    message: '',
    attachments: [] as File[],
  })
  const [submitted, setSubmitted] = useState(false)

  const faqs = [
    {
      id: 1,
      question: 'How do I book a vehicle?',
      answer: 'You can book a vehicle by searching on the home page, selecting your preferred vehicle, choosing dates and options, and completing the payment process.',
    },
    {
      id: 2,
      question: 'What documents do I need?',
      answer: 'You need a valid driving license and a national ID or passport. These documents should be uploaded in your profile section.',
    },
    {
      id: 3,
      question: 'Can I cancel my booking?',
      answer: 'Yes, you can cancel your booking free of charge up to 24 hours before your pickup time. Cancellations within 24 hours receive a 50% refund.',
    },
    {
      id: 4,
      question: 'What payment methods are accepted?',
      answer: 'We accept M-Pesa, credit/debit cards, and cash on pickup. All payments are processed securely.',
    },
    {
      id: 5,
      question: 'How do I contact the driver?',
      answer: 'Once a driver is assigned to your booking, you can contact them directly through the booking details page. Their contact information will be provided.',
    },
    {
      id: 6,
      question: 'What if I have an issue during my trip?',
      answer: 'You can contact our 24/7 support team through the support page or call our emergency hotline. We are always here to help.',
    },
  ]

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission
    console.log('Submit ticket', formData)
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ subject: '', message: '', attachments: [] })
    }, 3000)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      setFormData({
        ...formData,
        attachments: Array.from(e.target.files),
      })
    }
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Support & FAQ</h1>

      <div className="space-y-8">
        {/* FAQ Section */}
        <div>
          <h2 className="text-2xl font-semibold mb-6 flex items-center">
            <HelpCircle className="w-6 h-6 mr-2 text-primary-600" />
            Frequently Asked Questions
          </h2>
          <div className="space-y-4">
            {faqs.map((faq) => (
              <Card key={faq.id} className="overflow-hidden">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                  className="w-full flex justify-between items-center text-left"
                >
                  <h3 className="text-lg font-semibold text-gray-900 pr-4">{faq.question}</h3>
                  {expandedFaq === faq.id ? (
                    <ChevronUp className="w-5 h-5 text-gray-600 flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-600 flex-shrink-0" />
                  )}
                </button>
                {expandedFaq === faq.id && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <p className="text-gray-700">{faq.answer}</p>
                  </div>
                )}
              </Card>
            ))}
          </div>
        </div>

        {/* Contact Form */}
        <div>
          <h2 className="text-2xl font-semibold mb-6">Contact Us</h2>
          <Card>
            {submitted ? (
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Send className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Ticket Submitted!</h3>
                <p className="text-gray-600">We'll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <Input
                  label="Subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  placeholder="What can we help you with?"
                  required
                />
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Message
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    rows={6}
                    placeholder="Describe your issue or question..."
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Attachments (Optional)
                  </label>
                  <div className="flex items-center space-x-4">
                    <label className="flex-1 cursor-pointer">
                      <input
                        type="file"
                        multiple
                        onChange={handleFileChange}
                        className="hidden"
                      />
                      <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-primary-500 transition-colors">
                        <Paperclip className="w-6 h-6 text-gray-400 mx-auto mb-2" />
                        <span className="text-sm text-gray-600">
                          {formData.attachments.length > 0
                            ? `${formData.attachments.length} file(s) selected`
                            : 'Click to attach files or drag and drop'}
                        </span>
                      </div>
                    </label>
                  </div>
                  {formData.attachments.length > 0 && (
                    <div className="mt-2 space-y-1">
                      {formData.attachments.map((file, index) => (
                        <div key={index} className="text-sm text-gray-600">
                          • {file.name}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <Button type="submit" className="w-full flex items-center justify-center space-x-2">
                  <Send className="w-4 h-4" />
                  <span>Submit Ticket</span>
                </Button>
              </form>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}

