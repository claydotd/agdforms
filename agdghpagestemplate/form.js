;(() => {
  const {
    resolveParent,
    injectParentStylesheet,
    injectParentHeightScript,
    watchHeight,
    postForm,
  } = window.AgdForms

  const DEFAULT_PARENT = 'https://claydotd.github.io/agdghpagestemplate'

  const form = document.getElementById('enquiry-form')
  const success = document.getElementById('success')
  const errorEl = document.getElementById('form-error')
  const submitButton = document.getElementById('submit-button')
  const sendAnother = document.getElementById('send-another')

  const parentBase = resolveParent(DEFAULT_PARENT)

  injectParentStylesheet(parentBase)
  injectParentHeightScript(parentBase)
  watchHeight()

  function showSuccess() {
    form.classList.add('is-hidden')
    success.classList.remove('is-hidden')
    window.AgdForms.notifyHeight()
  }

  function showForm() {
    success.classList.add('is-hidden')
    form.classList.remove('is-hidden')
    errorEl.classList.add('is-hidden')
    errorEl.textContent = ''
    window.AgdForms.notifyHeight()
  }

  function showError(message) {
    errorEl.textContent = message
    errorEl.classList.remove('is-hidden')
    window.AgdForms.notifyHeight()
  }

  sendAnother.addEventListener('click', () => {
    form.reset()
    showForm()
  })

  form.addEventListener('submit', async (event) => {
    event.preventDefault()
    errorEl.classList.add('is-hidden')

    if (!form.reportValidity()) {
      window.AgdForms.notifyHeight()
      return
    }

    submitButton.disabled = true
    try {
      await postForm(form)
      form.reset()
      showSuccess()
    } catch (error) {
      showError(
        error instanceof Error
          ? error.message
          : 'Something went wrong sending your message. Please try again.',
      )
    } finally {
      submitButton.disabled = false
    }
  })
})()
