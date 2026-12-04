import { useCallback, useEffect, useState } from 'react'
import { useNuiEvent } from './hooks/useNuiEvent'
import { fetchNui } from './lib/fetchNui'
import RadialMenu from './components/RadialMenu'

const isPreview =
  typeof window !== 'undefined' &&
  Boolean(new URLSearchParams(window.location.search).has('preview'))

const previewItems = [
  {
    id: 'citizen',
    title: 'Citizen',
    icon: 'user',
    items: [
      { id: 'givenum', title: 'Give Contact Details', icon: 'address-book', shouldClose: true },
      { id: 'getintrunk', title: 'Get In Trunk', icon: 'car', shouldClose: true },
    ],
  },
  {
    id: 'general',
    title: 'General',
    icon: 'rectangle-list',
    items: [
      { id: 'togglelock', title: 'Toggle Doorlock', icon: 'door-closed', shouldClose: true },
      { id: 'clothesmenu', title: 'Clothing', icon: 'shirt', shouldClose: true },
    ],
  },
  {
    id: 'vehicle',
    title: 'Vehicle',
    icon: 'car',
    items: [
      { id: 'vehicledoors', title: 'Vehicle Doors', icon: 'car-side', shouldClose: false },
      { id: 'vehicle-flip', title: 'Flip Vehicle', icon: 'car-burst', shouldClose: true },
    ],
  },
]

export default function App() {
  const [visible, setVisible] = useState(false)
  const [items, setItems] = useState([])

  useEffect(() => {
    if (isPreview) {
      setItems(previewItems)
      setVisible(true)
    }
  }, [])

  useNuiEvent('ui', (data) => {
    if (!data) return
    if (data.radial) {
      setItems(Array.isArray(data.items) ? data.items : [])
      setVisible(true)
    } else {
      setVisible(false)
    }
  })

  const handleClose = useCallback(() => {
    setVisible(false)
    fetchNui('closeRadial', { delay: false })
  }, [])

  const handleSelect = useCallback(
    (item) => {
      fetchNui('selectItem', { itemData: item })
      if (item.shouldClose !== false) handleClose()
    },
    [handleClose]
  )

  return (
    <RadialMenu
      visible={visible}
      items={items}
      onSelect={handleSelect}
      onClose={handleClose}
    />
  )
}
