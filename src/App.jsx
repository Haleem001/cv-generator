// App.jsx
import { MantineProvider, createTheme } from '@mantine/core';
import CVGenerator from './components/CVGenerator';
import '@mantine/core/styles.css';


const myColor = [
  '#e4fff7',
  '#d2faee',
  '#a7f4dd',
  '#78edca',
  '#53e7ba',
  '#3ce4b0',
  '#2be3ab',
  '#1ac995',
  '#02b384',
  '#009b70'
];

const theme = createTheme({
  colors: {
    myColor,
  }
});
function App() {
  return (
    <MantineProvider theme={theme}>
      <CVGenerator />
    </MantineProvider>
  );
}

export default App;