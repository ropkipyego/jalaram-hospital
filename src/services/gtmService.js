/**
 * GTM (Google Tag Manager) and GA4 Tracking Service
 * Manages data layer events for analytics tracking
 */

// GA4 Measurement ID
export const GA4_MEASUREMENT_ID = 'G-X3NKPPEYMQ'
export const GTM_CONTAINER_ID = 'GTM-TKFD5S59'

/**
 * Push event to GTM data layer
 * @param {string} eventName - GA4 event name
 * @param {object} eventData - Event data object
 */
export const pushDataLayerEvent = (eventName, eventData = {}) => {
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push({
      event: eventName,
      ...eventData,
      timestamp: new Date().toISOString()
    })
    console.log(`[GTM Event] ${eventName}:`, eventData)
  }
}

/**
 * Track phone call initiation
 * @param {object} data - Call data
 */
export const trackPhoneCall = (data = {}) => {
  pushDataLayerEvent('phone_click', {
    event_category: 'engagement',
    event_label: 'call_button_clicked',
    phone_number: '0726100462',
    ...data
  })
}

/**
 * Track appointment form submission (lead generation)
 * @param {object} formData - Form submission data
 */
export const trackAppointmentSubmission = (formData) => {
  pushDataLayerEvent('generate_lead', {
    event_category: 'lead',
    event_label: 'appointment_form_submitted',
    value: 1,
    currency: 'KES',
    // Lead information
    first_name: formData.firstName || '',
    last_name: formData.lastName || '',
    email: formData.email || '',
    phone: formData.phone || '',
    department: formData.department || '',
    preferred_date: formData.preferredDate || '',
    preferred_time: formData.preferredTime || '',
    is_emergency: formData.isEmergency || false,
    reason: formData.reason || ''
  })
}

/**
 * Track appointment form field interactions
 * @param {string} fieldName - Field name
 * @param {string} action - Action type (focus, blur, change)
 */
export const trackFormFieldInteraction = (fieldName, action) => {
  pushDataLayerEvent('form_interaction', {
    event_category: 'engagement',
    event_label: `appointment_form_${action}`,
    field_name: fieldName
  })
}

/**
 * Track department view (custom event for clinic pages)
 * @param {string} departmentName - Department name
 */
export const trackDepartmentView = (departmentName) => {
  pushDataLayerEvent('view_department', {
    event_category: 'engagement',
    event_label: 'department_page_viewed',
    department: departmentName
  })
}

/**
 * Set user properties for GA4
 * @param {object} userData - User properties
 */
export const setUserProperties = (userData = {}) => {
  if (typeof window !== 'undefined' && window.dataLayer) {
    window.dataLayer.push({
      'user_properties': userData
    })
  }
}

export default {
  pushDataLayerEvent,
  trackPhoneCall,
  trackAppointmentSubmission,
  trackFormFieldInteraction,
  trackDepartmentView,
  setUserProperties
}
