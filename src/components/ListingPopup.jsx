import { createContext, useCallback, useContext, useState } from 'react'
import { HostelModal, MessModal, ReviewModal } from './ListingModal'

const ListingPopupContext = createContext(null)

export function ListingPopupProvider({ children }) {
  const [popup, setPopup] = useState(null)

  const close = useCallback(() => setPopup(null), [])

  // JWT gate: only open the details popup when the user is logged in.
  // No backend call — just check that the frontend has a token.
  const open = useCallback((payload) => {
    if (!localStorage.getItem('access_token')) return
    setPopup(payload)
  }, [])

  return (
    <ListingPopupContext.Provider value={{ open, close }}>
      {children}
      {popup?.kind === 'hostel' && (
        <HostelModal hostel={popup.item} onClose={close} />
      )}
      {popup?.kind === 'mess' && (
        <MessModal item={popup.item} onClose={close} />
      )}
      {popup?.kind === 'review' && (
        <ReviewModal item={popup.item} image={popup.image} onClose={close} />
      )}
    </ListingPopupContext.Provider>
  )
}

export function useListingPopup() {
  const context = useContext(ListingPopupContext)
  if (!context) {
    throw new Error('useListingPopup must be used inside ListingPopupProvider')
  }
  return context
}
