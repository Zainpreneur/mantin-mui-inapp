import { ThemeProvider } from '@mui/material/styles'
import theme from './theme'
import { CssBaseline } from '@mui/material'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <div style={{ minHeight: '100vh', padding: 32, fontFamily: '"Inter", system-ui, sans-serif' }}>
        <h1 style={{ color: '#6366F1', marginBottom: 24, fontSize: 36 }}>
          InApp Theme
        </h1>
        <p style={{ color: '#6B7280', marginBottom: 32 }}>
          A light MUI theme inspired by the InApp design system
        </p>
        <div style={{ display: 'grid', gap: 16, marginTop: 32 }}>
          <button variant="contained" style={{ width: '100%', backgroundColor: '#6366F1', color: 'white' }}>
            Primary Action
          </button>
          <button variant="outlined" style={{ width: '100%', color: '#6366F1' }}>
            Secondary Action
          </button>
          <button variant="text" style={{ width: '100%' }}>
            Text Action
          </button>
        </div>
        <div style={{ mt: 32, p: 24, backgroundColor: '#F1F5F9', borderRadius: 12 }}>
          <h3 style={{ color: '#6366F1', margin: '0 0 16 0' }}>InApp Features</h3>
          <p style={{ color: '#6B7280', margin: 0 }}>
            Light theme, custom colors, MUI v9 components, modern dashboard layout
          </p>
        </div>
      </div>
    </ThemeProvider>
  )
}

export default App