import { useState, FormEvent } from 'react'
import './GoodMorningPage.css'

interface FormData {
  name: string
  phone: string
  email: string
}

interface FormErrors {
  name?: string
  phone?: string
  email?: string
}

function GoodMorningPage() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    phone: '',
    email: ''
  })

  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = 'Name is required'
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone number is required'
    } else if (!/^\+?[\d\s\-()]+$/.test(formData.phone)) {
      newErrors.phone = 'Please enter a valid phone number'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (validateForm()) {
      try {
        // Submit to backend API using environment variable
        const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:3000/api/v1';
        const response = await fetch(`${apiUrl}/contacts`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        })

        if (!response.ok) {
          throw new Error('Failed to submit form')
        }

        const data = await response.json()
        console.log('Form submitted successfully!')
        console.log('Response from server:', data)

        // Display success state
        setIsSubmitted(true)

        // Reset form after 3 seconds
        setTimeout(() => {
          setFormData({ name: '', phone: '', email: '' })
          setIsSubmitted(false)
        }, 3000)
      } catch (error) {
        console.error('Error submitting form:', error)
        // You could set an error state here to show to the user
      }
    }
  }

  const handleChange = (field: keyof FormData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [field]: e.target.value
    }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: undefined
      }))
    }
  }

  return (
    <div className="morning-container">
      {/* Decorative background elements */}
      <div className="bg-orb bg-orb-1"></div>
      <div className="bg-orb bg-orb-2"></div>
      <div className="bg-orb bg-orb-3"></div>

      <div className="content-wrapper">
        <header className="morning-header">
          <h1 className="morning-title">Good Morning</h1>
          <p className="morning-subtitle">Start your day with us</p>
        </header>

        <div className="form-card">
          {isSubmitted ? (
            <div className="success-message">
              <div className="success-icon">✓</div>
              <h2>Thank you, {formData.name}!</h2>
              <p>We'll be in touch soon.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="morning-form" noValidate>
              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleChange('name')}
                  className={`form-input ${errors.name ? 'error' : ''}`}
                  placeholder="Jane Doe"
                />
                {errors.name && <span className="error-message">{errors.name}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="phone" className="form-label">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={handleChange('phone')}
                  className={`form-input ${errors.phone ? 'error' : ''}`}
                  placeholder="+1 (555) 123-4567"
                />
                {errors.phone && <span className="error-message">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange('email')}
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  placeholder="jane@example.com"
                />
                {errors.email && <span className="error-message">{errors.email}</span>}
              </div>

              <button type="submit" className="submit-button">
                <span className="button-text">Submit</span>
                <span className="button-arrow">→</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  )
}

export default GoodMorningPage
