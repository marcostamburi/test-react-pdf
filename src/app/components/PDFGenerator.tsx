// components/PDFGenerator.jsx
import React from 'react';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { MyDocument } from './MyDocument'; // Asegúrate de ajustar la ruta
import { MyDocumentContent } from '../interfaces/MyDocumentProps';

// Este componente contiene las APIs específicas del navegador
interface PDFGeneratorProps {
  contentProp: MyDocumentContent;
}

const PDFGenerator = ({ contentProp }: PDFGeneratorProps) => (
  <div>
    <PDFDownloadLink document={<MyDocument content={contentProp} />} fileName="mi_ejemplo6.pdf">
      {({ loading }) =>
        loading ? 'Cargando documento...' : 'Descargar PDF'
      }
    </PDFDownloadLink>
  </div>
);

export default PDFGenerator;