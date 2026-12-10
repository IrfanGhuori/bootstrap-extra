/*!
* Bootstrap Extra (https://github.com/IrfanGhuori/bootstrap-extra)
* Licensed under MIT (https://github.com/IrfanGhuori/bootstrap-extra/blob/main/LICENSE)
* Copyright 2011-2027 The Bootstrap Authors (https://github.com/IrfanGhuori)
*/

import * as React from 'react'
import * as Bootstrap from 'bootstrap'

const activeAlerts = new Set()

const defaults = {
  element: 'body',
  type: 'info',
  allow_dismiss: true,
  allow_duplicates: true,
  newest_on_top: false,
  showProgressbar: false,
  placement: { from: 'top', align: 'right' },
  offset: 20,
  spacing: 10,
  z_index: 1031,
  delay: 5000,
  timer: 1000,
  mouse_over: null,
  animate: { enter: 'animated fadeInDown', exit: 'animated fadeOutUp' },
  icon_type: 'class',
  onShow: null,
  onShown: null,
  onClose: null,
  onClosed: null
}

function elementsWithin(root, selector) {
  const elements = []
  if (root instanceof Element && root.matches(selector)) elements.push(root)
  elements.push(...root.querySelectorAll(selector))
  return elements
}

function setAlertText(element, selector, value) {
  const target = element.querySelector(selector)
  if (target) target.textContent = value == null ? '' : String(value)
}

function notifyPosition(element, options, offset) {
  const { from, align } = options.placement
  const siblings = [...document.querySelectorAll(`[data-be-alert-position="${from}-${align}"]:not([data-closing="true"])`)]
    .filter(item => item !== element)
  let position = offset.y
  if (options.newest_on_top) {
    for (const sibling of siblings) {
      position += element.offsetHeight + Number(options.spacing)
      sibling.style[from] = `${position}px`
      position += sibling.offsetHeight
    }
  } else {
    for (const sibling of siblings) {
      const siblingOffset = Number.parseFloat(getComputedStyle(sibling)[from]) || 0
      position = Math.max(position, siblingOffset + sibling.offsetHeight + Number(options.spacing))
    }
  }
  element.style[from] = `${position}px`
}

export function showAlert(content, settings = {}) {
  if (typeof document === 'undefined') throw new Error('showAlert requires a browser document')

  const message = typeof content === 'string' ? content : content?.message
  if (message == null) throw new TypeError('showAlert requires a message')

  const options = {
    ...defaults,
    ...settings,
    placement: { ...defaults.placement, ...settings.placement },
    animate: { ...defaults.animate, ...settings.animate }
  }
  const offset = typeof options.offset === 'number'
    ? { x: options.offset, y: options.offset }
    : { x: Number(options.offset?.x ?? defaults.offset), y: Number(options.offset?.y ?? defaults.offset) }
  if (!['top', 'bottom'].includes(options.placement.from) ||
      !['left', 'right', 'center'].includes(options.placement.align)) {
    throw new TypeError('Alert placement must use top/bottom and left/right/center')
  }
  const details = typeof content === 'string' ? {} : content
  const type = String(options.type).replace(/[^a-z0-9_-]/gi, '')
  const target = typeof options.element === 'string'
    ? document.querySelector(options.element)
    : options.element
  if (!target) throw new Error(`Alert container not found: ${options.element}`)

  if (!options.allow_duplicates) {
    const duplicate = [...activeAlerts].find(alert =>
      alert.element.dataset.beAlertType === type &&
      alert.element.querySelector('[data-alret="title"]')?.textContent === String(details.title || '') &&
      alert.element.querySelector('[data-alret="message"]')?.textContent === String(message)
    )
    if (duplicate) return duplicate
  }

  const element = document.createElement('div')
  element.className = `alert alert-${type} ${options.animate.enter || ''}`.trim()
  element.setAttribute('role', 'alert')
  element.dataset.alret = 'container'
  element.dataset.beAlertType = type
  element.dataset.beAlertPosition = `${options.placement.from}-${options.placement.align}`
  element.style.cssText = `display:inline-block;margin:0 auto;padding-left:65px;position:${options.position || (target === document.body ? 'fixed' : 'absolute')};transition:all .5s ease-in-out;z-index:${Number(options.z_index)};`
  if (options.placement.align === 'center') {
    element.style.left = '0'
    element.style.right = '0'
  } else {
    element.style[options.placement.align] = `${offset.x}px`
  }

  const dismiss = document.createElement('button')
  dismiss.type = 'button'
  dismiss.className = 'close'
  dismiss.setAttribute('aria-label', 'Close')
  dismiss.dataset.alret = 'dismiss'
  dismiss.textContent = '×'
  dismiss.style.cssText = `position:absolute;right:10px;top:5px;z-index:${Number(options.z_index) + 2};`
  if (options.allow_dismiss) dismiss.addEventListener('click', () => handle.close())
  else dismiss.hidden = true

  const icon = document.createElement(details.icon_type === 'img' || options.icon_type === 'img' ? 'img' : 'span')
  icon.dataset.alret = 'icon'
  if (details.icon) {
    if (icon instanceof HTMLImageElement) icon.src = String(details.icon)
    else icon.className = String(details.icon)
  }
  const title = document.createElement('span')
  title.dataset.alret = 'title'
  title.textContent = details.title == null ? '' : String(details.title)
  const body = document.createElement('span')
  body.dataset.alret = 'message'
  body.textContent = String(message)
  element.append(dismiss, icon, document.createTextNode(' '), title, document.createTextNode(' '), body)

  let alertLink = null
  if (details.url && details.url !== '#') {
    alertLink = document.createElement('a')
    alertLink.dataset.alret = 'url'
    alertLink.href = String(details.url)
    alertLink.target = String(details.target || options.url_target || '_blank')
    alertLink.style.cssText = 'position:absolute;inset:0;z-index:1;'
    element.append(alertLink)
  }

  let progressBar = null
  if (options.showProgressbar) {
    const progress = document.createElement('div')
    progress.dataset.alret = 'progressbar'
    progress.className = 'progress'
    progressBar = document.createElement('div')
    progressBar.className = `progress-bar progress-bar-${type}`
    progressBar.setAttribute('role', 'progressbar')
    progressBar.setAttribute('aria-valuemin', '0')
    progressBar.setAttribute('aria-valuemax', '100')
    progressBar.setAttribute('aria-valuenow', '0')
    progress.append(progressBar)
    element.append(progress)
  }

  let timerId
  let closed = false
  let currentType = type
  let remaining = Number(options.delay)
  let previousTick = Date.now()
  const handle = {
    element,
    close() {
      if (closed) return
      closed = true
      clearInterval(timerId)
      activeAlerts.delete(handle)
      element.dataset.closing = 'true'
      if (options.animate.exit) element.classList.add(...options.animate.exit.split(/\s+/).filter(Boolean))
      options.onClose?.call(element)
      const remove = () => {
        element.remove()
        options.onClosed?.call(element)
      }
      element.addEventListener('animationend', remove, { once: true })
      setTimeout(() => {
        if (element.isConnected) remove()
      }, 600)
    },
    update(changes = {}) {
      if (changes.type) {
        const nextType = String(changes.type).replace(/[^a-z0-9_-]/gi, '')
        element.classList.remove(`alert-${currentType}`)
        element.classList.add(`alert-${nextType}`)
        if (progressBar) {
          progressBar.classList.remove(`progress-bar-${currentType}`)
          progressBar.classList.add(`progress-bar-${nextType}`)
        }
        currentType = nextType
        element.dataset.beAlertType = currentType
      }
      for (const key of ['title', 'message']) {
        if (key in changes) setAlertText(element, `[data-alret="${key}"]`, changes[key])
      }
      if ('progress' in changes && progressBar) {
        const progress = Math.max(0, Math.min(100, Number(changes.progress)))
        progressBar.style.width = `${progress}%`
        progressBar.setAttribute('aria-valuenow', String(progress))
      }
      if ('url' in changes) {
        if (alertLink) alertLink.href = String(changes.url)
      }
      if ('target' in changes && alertLink) alertLink.target = String(changes.target)
      if ('icon' in changes) {
        if (icon instanceof HTMLImageElement) icon.src = String(changes.icon)
        else icon.className = String(changes.icon)
      }
    }
  }

  element.addEventListener('mouseenter', () => { element.dataset.beHovering = 'true' })
  element.addEventListener('mouseleave', () => { element.dataset.beHovering = 'false' })
  target.append(element)
  notifyPosition(element, options, offset)
  activeAlerts.add(handle)
  options.onShow?.call(element)
  options.onShown?.call(element)

  if (Number(options.delay) > 0) {
    timerId = setInterval(() => {
      const now = Date.now()
      const elapsed = now - previousTick
      previousTick = now
      if (options.mouse_over === 'pause' && element.dataset.beHovering === 'true') return
      remaining -= elapsed
      if (progressBar) {
        const progress = Math.max(0, Math.min(100, 100 * (1 - remaining / Number(options.delay))))
        progressBar.style.width = `${progress}%`
        progressBar.setAttribute('aria-valuenow', String(progress))
      }
      if (remaining <= 0) handle.close()
    }, Math.max(50, Number(options.timer) || 1000))
  }
  return handle
}

export function closeAlerts(filter = 'all') {
  for (const alert of [...activeAlerts]) {
    const matches = filter === 'all' ||
      alert.element.dataset.beAlertType === filter ||
      alert.element.dataset.beAlertPosition === filter ||
      (typeof filter === 'string' && alert.element.matches(filter))
    if (matches) alert.close()
  }
}

export function closeAlertsExcept(filter) {
  for (const alert of [...activeAlerts]) {
    if (alert.element.dataset.beAlertType !== filter && !alert.element.matches(filter)) alert.close()
  }
}

export function playSound(source) {
  if (typeof document === 'undefined') throw new Error('playSound requires a browser document')
  const audio = document.createElement('audio')
  audio.className = 'sound-player'
  audio.autoplay = true
  audio.style.display = 'none'
  audio.src = source
  document.body.append(audio)
  return audio
}

export function stopSound(root = document) {
  root.querySelectorAll('.sound-player').forEach(audio => audio.remove())
}

export function TextLimit({ children, limit = 60, moreText = 'Show more', lessText = 'Show less', ...props }) {
  const [expanded, setExpanded] = React.useState(false)
  if (typeof children !== 'string' && typeof children !== 'number') {
    return React.createElement('span', props, children)
  }
  const text = String(children)
  if (text.length <= limit) return React.createElement('span', props, text)
  return React.createElement(
    'span',
    props,
    expanded ? text : `${text.slice(0, limit)}...`,
    ' ',
    React.createElement('button', {
      type: 'button',
      className: 'morelink',
      onClick: () => setExpanded(value => !value)
    }, expanded ? lessText : moreText)
  )
}

export function initBootstrapExtra(root = document) {
  if (typeof document === 'undefined') return () => {}

  const bodyBackground = {
    image: document.body.style.backgroundImage,
    position: document.body.style.backgroundPosition,
    repeat: document.body.style.backgroundRepeat,
    size: document.body.style.backgroundSize,
    attachment: document.body.style.backgroundAttachment
  }
  const menuIcons = new Map()
  const displayValues = new Map()
  const inlineStyles = new Map()
  const rippleNodes = new Set()
  const timers = []
  const hadPageLoadedClass = document.body.classList.contains('page-loaded')
  const navVisibility = new Map()
  let previousBackgroundImage = null
  let previousBackgroundElement = null

  const scan = node => {
    if (!node || typeof node.querySelectorAll !== 'function') return
    for (const element of elementsWithin(node, '[data-setcolor]')) {
      if (!inlineStyles.has(element)) {
        inlineStyles.set(element, { background: element.style.background, boxShadow: element.style.boxShadow })
      }
      element.style.background = element.dataset.setcolor
    }
    for (const element of elementsWithin(node, '.shadow[data-shadow]')) {
      if (!inlineStyles.has(element)) {
        inlineStyles.set(element, { background: element.style.background, boxShadow: element.style.boxShadow })
      }
      element.style.boxShadow = `0 0 8px rgba(0, 0, 0, 0.18), 0 8px 16px rgba(0, 0, 0, 0.${element.dataset.shadow})`
    }
    for (const element of elementsWithin(node, '.navbar-toggler-icon')) {
      if (element.childElementCount === 0) {
        const wasOpen = element.classList.contains('open')
        const lines = []
        for (const className of ['line-menu half start', 'line-menu', 'line-menu half end']) {
          const line = document.createElement('div')
          line.className = className
          element.append(line)
          lines.push(line)
        }
        menuIcons.set(element, { lines, wasOpen })
      }
    }
    const cover = elementsWithin(node, '.img-cover')[0]
    if (cover && cover !== previousBackgroundElement) {
      previousBackgroundElement = cover
      previousBackgroundImage = document.body.style.backgroundImage
      document.body.style.backgroundImage = `url("${cover.currentSrc || cover.src}")`
      document.body.style.backgroundPosition = 'center'
      document.body.style.backgroundRepeat = 'no-repeat'
      document.body.style.backgroundSize = 'cover'
      document.body.style.backgroundAttachment = 'fixed'
    }
  }

  const findTarget = link => {
    const href = link.getAttribute('href')
    if (!href || !href.includes('#')) return null
    return document.getElementById(href.slice(href.indexOf('#') + 1))
  }

  const onClick = event => {
    const target = event.target instanceof Element ? event.target : event.target.parentElement
    const link = target?.closest('a.scrollLink')
    if (link && root.contains(link)) {
      const destination = findTarget(link)
      if (destination) {
        event.preventDefault()
        destination.scrollIntoView({ behavior: 'smooth' })
      }
    }

    const goUp = target?.closest('.goup')
    if (goUp && root.contains(goUp)) window.scrollTo({ top: 0, behavior: 'smooth' })

    const menu = target?.closest('.navbar-toggler-icon')
    if (menu && root.contains(menu)) menu.classList.toggle('open')

    const ripple = target?.closest('.ripple-effect')
    if (ripple && root.contains(ripple)) {
      let ink = ripple.querySelector(':scope > .ink')
      if (!ink) {
        ink = document.createElement('span')
        ink.className = 'ink'
        ripple.prepend(ink)
        rippleNodes.add(ink)
      }
      const size = Math.max(ripple.offsetWidth, ripple.offsetHeight)
      const bounds = ripple.getBoundingClientRect()
      ink.classList.remove('animate')
      ink.style.width = `${size}px`
      ink.style.height = `${size}px`
      ink.style.left = `${event.clientX - bounds.left - size / 2}px`
      ink.style.top = `${event.clientY - bounds.top - size / 2}px`
      requestAnimationFrame(() => ink.classList.add('animate'))
    }

    const videoButton = target?.closest('.video-btn[data-src]')
    if (videoButton && root.contains(videoButton)) {
      const modalSelector = videoButton.getAttribute('data-bs-target')
      const modal = modalSelector?.startsWith('#') ? document.getElementById(modalSelector.slice(1)) : null
      if (modal) modal.dataset.beVideoSrc = videoButton.dataset.src
    }
  }

  const onScroll = () => {
    for (const element of elementsWithin(root, '.goup')) {
      if (!displayValues.has(element)) displayValues.set(element, element.style.display)
      const originalDisplay = displayValues.get(element)
      element.style.display = window.scrollY >= 50
        ? (originalDisplay && originalDisplay !== 'none' ? originalDisplay : 'block')
        : 'none'
    }
  }

  const onModalShown = event => {
    const modal = event.target
    if (!(modal instanceof Element) || !modal.dataset.beVideoSrc) return
    const iframe = modal.querySelector('#video, .embed-responsive-item')
    if (!iframe) return
    try {
      const url = new URL(modal.dataset.beVideoSrc, window.location.href)
      url.searchParams.set('autoplay', '1')
      url.searchParams.set('modestbranding', '1')
      url.searchParams.set('showinfo', '0')
      iframe.src = url.href
    } catch (error) {
      console.error('Unable to set video modal source', error)
    }
  }

  const onModalHide = event => {
    const modal = event.target
    if (!(modal instanceof Element) || !modal.dataset.beVideoSrc) return
    const iframe = modal.querySelector('#video, .embed-responsive-item')
    if (iframe) iframe.src = modal.dataset.beVideoSrc
  }

  scan(root)
  root.addEventListener('click', onClick)
  root.addEventListener('shown.bs.modal', onModalShown)
  root.addEventListener('hide.bs.modal', onModalHide)
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()

  const observer = new MutationObserver(records => {
    for (const record of records) {
      record.addedNodes.forEach(scan)
    }
    onScroll()
  })
  observer.observe(root, { childList: true, subtree: true })

  const preloader = root.querySelector('.preloader')
  if (preloader) {
    const percentage = preloader.querySelector('#percentage')
    const progress = preloader.querySelector('#loader-progress')
    if (percentage && progress) {
      const timer = setInterval(() => {
        const current = Math.min(100, (Number.parseInt(percentage.textContent, 10) || 0) + 1)
        percentage.textContent = String(current)
        progress.style.transition = 'width .15s'
        progress.style.width = `${current}%`
        if (current === 100 && document.readyState === 'complete') {
          clearInterval(timer)
          document.body.classList.add('page-loaded')
          document.querySelectorAll('nav').forEach(nav => {
            if (!navVisibility.has(nav)) navVisibility.set(nav, nav.style.visibility)
            const navTimer = setTimeout(() => { nav.style.visibility = 'visible' }, 880)
            timers.push(navTimer)
          })
        }
      }, 20)
      timers.push(timer)
    }
  }

  return () => {
    observer.disconnect()
    root.removeEventListener('click', onClick)
    root.removeEventListener('shown.bs.modal', onModalShown)
    root.removeEventListener('hide.bs.modal', onModalHide)
    window.removeEventListener('scroll', onScroll)
    timers.forEach(timer => {
      clearInterval(timer)
      clearTimeout(timer)
    })
    for (const [element, { lines, wasOpen }] of menuIcons) {
      lines.forEach(line => line.remove())
      element.classList.toggle('open', wasOpen)
    }
    rippleNodes.forEach(node => node.remove())
    for (const [element, display] of displayValues) element.style.display = display
    for (const [element, styles] of inlineStyles) {
      element.style.background = styles.background
      element.style.boxShadow = styles.boxShadow
    }
    for (const [nav, visibility] of navVisibility) nav.style.visibility = visibility
    if (!hadPageLoadedClass) document.body.classList.remove('page-loaded')
    document.body.style.backgroundImage = previousBackgroundImage || bodyBackground.image
    document.body.style.backgroundPosition = bodyBackground.position
    document.body.style.backgroundRepeat = bodyBackground.repeat
    document.body.style.backgroundSize = bodyBackground.size
    document.body.style.backgroundAttachment = bodyBackground.attachment
  }
}

export function useBootstrapExtra(rootRef) {
  React.useEffect(() => {
    const root = rootRef?.current || document
    return initBootstrapExtra(root)
  }, [rootRef])
}

export { Bootstrap }
