import QRCodeReact from 'qrcode.react'

interface Props {
  value: string
}

export default function QRCode({ value }: Props) {
  const handleDownload = () => {
    const qr = document.querySelector('canvas')
    if (qr) {
      const link = document.createElement('a')
      link.href = qr.toDataURL('image/png')
      link.download = 'wallet-qr-code.png'
      link.click()
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-2xl p-8 text-center">
      <QRCodeReact
        value={value}
        size={200}
        level="H"
        includeMargin={true}
        className="mx-auto mb-4"
      />
      
      <button
        onClick={handleDownload}
        className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-2 px-6 rounded-lg transition"
      >
        Download QR Code
      </button>
    </div>
  )
}
