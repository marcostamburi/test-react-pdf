import React from 'react';
import { Page, Text, View, Document, StyleSheet, Font } from '@react-pdf/renderer';
import { MyDocumentContent } from '../interfaces/MyDocumentProps';

// Nota: No puedo inferir 'MyDocumentContent' sin el archivo de interfaces,
// así que he replicado la interfaz aquí para que el código sea completo.


interface MyDocumentProps {
  content: MyDocumentContent;
}



// --- Estilos de React-PDF ---
const styles = StyleSheet.create({
  page: {
    padding: 20,
    backgroundColor: '#FFFFFF', // Fondo blanco
    fontFamily: 'Helvetica', // Fuente estándar
  },
  // Estilos Generales
  shadowBox: {
    // Las sombras son limitadas en React-PDF. Usamos border y elevación para simular algo similar.
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 10,
    padding: 15,
    marginBottom: 20,
    backgroundColor: '#FAFAFA', // Color de fondo claro
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#000000',
  },
  // Contenedor de Detalle (grid de 2 columnas)
  detailContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap', // Permite que los elementos fluyan a la siguiente línea si es necesario
    justifyContent: 'space-between',
  },
  column: {
    width: '50%', // Define dos columnas
    paddingRight: 10,
  },
  // Texto de detalles
  detailText: {
    fontSize: 10,
    marginBottom: 5,
  },
  strongText: {
    fontWeight: 'bold',
  },
  // Estilos para los 'Chips' de estado (Estado/Peritaje)
  stateChipBase: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 5,
    fontSize: 9,
    color: 'white',
    marginLeft: 5,
    // La View actúa como el 'div'
  },
  stateChipApproved: {
    backgroundColor: '#10B981', // Verde (bg-green-600)
  },
  stateChipPending: {
    backgroundColor: '#F59E0B', // Amarillo (bg-yellow-500)
  },
  // Estilos para Reparaciones
  repairsHeader: {
    fontSize: 11,
    fontWeight: 'bold',
    marginBottom: 5,
    marginTop: 10,
  },
  repairsChipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 5, // No hay 'gap' en React-PDF, hay que simular con margin
    marginTop: 5,
  },
  repairChip: {
    fontSize: 9,
    color: 'white',
    backgroundColor: '#059669', // Un color de acento
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 5,
    marginBottom: 5, // Simula el 'gap' vertical
    marginRight: 5, // Simula el 'gap' horizontal
  },
  // Estilos para la tabla
  table: {
    display: 'flex',
    width: 'auto',
    borderStyle: 'solid',
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  tableRow: {
    flexDirection: 'row',
    borderBottomColor: '#E5E7EB',
    borderBottomWidth: 1,
    alignItems: 'center',
    height: 24,
  },
  tableHeader: {
    backgroundColor: '#F3F4F6', // bg-neutral-secondary-medium
    fontWeight: 'bold',
  },
  tableColHeader: {
    width: '50%',
    paddingHorizontal: 6,
    paddingVertical: 4,
    fontSize: 10,
    fontWeight: 'bold',
  },
  tableCol: {
    width: '50%',
    paddingHorizontal: 6,
    paddingVertical: 4,
    fontSize: 10,
  },
});

// Función auxiliar para formatear moneda
const formatCurrency = (amount: number, currency?: string) => {
  return currency
    ? new Intl.NumberFormat("es-AR", {
        style: "currency",
        currency: currency,
        maximumFractionDigits: 0,
      }).format(amount)
    : `$${amount.toLocaleString('es-AR')}`;
};

// Create Document Component
export const MyDocument = ({ content }: MyDocumentProps) => (
  <Document>
    <Page size="A4" style={styles.page}>
      
      {/* SECCIÓN 1: Detalle de Cotización */}
      <View style={styles.shadowBox}>
        <Text style={styles.title}>Detalle de Cotización</Text>

        <View style={styles.detailContainer}>
          
          {/* Columna 1 de Detalles */}
          <View style={styles.column}>
            <Text style={styles.detailText}>
              <Text style={styles.strongText}>Creado el:</Text> {content.CreatedAt}
            </Text>
            <Text style={styles.detailText}>
              <Text style={styles.strongText}>ID:</Text> {content.id}
            </Text>
            
            {/* Estado */}
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
                <Text style={styles.strongText}>Estado: </Text>
                <View style={[
                  styles.stateChipBase,
                  content.quoteState === 'Aprobada' || content.quoteState === 'Modificada_Y_Aprobada' 
                    ? styles.stateChipApproved 
                    : styles.stateChipPending
                ]}>
                  <Text>{content.quoteState}</Text>
                </View>
            </View>
            
            {/* Peritaje */}
            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 5 }}>
                <Text style={styles.strongText}>Peritaje: </Text>
                <View style={[
                  styles.stateChipBase,
                  content.reportState === "Realizado" 
                    ? styles.stateChipApproved 
                    : styles.stateChipPending
                ]}>
                  <Text>{content.reportState}</Text>
                </View>
            </View>

            <View style={{ height: 5 }} /> {/* Espacio */}

            {/* Precios */}
            <Text style={styles.detailText}>
              <Text style={styles.strongText}>Precio previo:</Text> {formatCurrency(content.preReportPrice, content.Currency)}
            </Text>
            <Text style={styles.detailText}>
              <Text style={styles.strongText}>Precio final:</Text> {formatCurrency(content.finalPrice, content.Currency)}
            </Text>

            <View style={{ height: 5 }} /> {/* Espacio */}

            <Text style={styles.detailText}>
              <Text style={styles.strongText}>Marca:</Text> {content.Brand ?? "No especificado"}
            </Text>
            <Text style={styles.detailText}>
              <Text style={styles.strongText}>Modelo:</Text> {content.Model}
            </Text>
            <Text style={styles.detailText}>
              <Text style={styles.strongText}>Patente:</Text> {content.Patent}
            </Text>
            <Text style={styles.detailText}>
              <Text style={styles.strongText}>Color:</Text> {content.color || "No especificado"}
            </Text>
            <Text style={styles.detailText}>
              <Text style={styles.strongText}>Version:</Text> {content.Version || "No especificado"}
            </Text>
            <Text style={styles.detailText}>
              <Text style={styles.strongText}>Transmisión:</Text> {content.transmission || "No especificado"}
            </Text>
            <Text style={styles.detailText}>
              <Text style={styles.strongText}>Kilómetros:</Text> {content.kilometers?.toLocaleString('es-AR') || "No especificado"}
            </Text>
            <Text style={styles.detailText}>
              <Text style={styles.strongText}>DNI del propietario:</Text> {content.ownerDni || "No especificado"}
            </Text>
          </View>

          {/* Columna 2: Reparaciones */}
          <View style={styles.column}>
            <Text style={styles.repairsHeader}>Reparaciones del auto</Text>
            
            {content.Repairs && content.Repairs.length > 0 ? (
              <View style={styles.repairsChipContainer}>
                {content.Repairs.map((rep) => (
                  <View key={rep.id} style={styles.repairChip}>
                    <Text>
                      {rep.description}: {rep.price ? formatCurrency(rep.price, content.Currency) : 'N/A'}
                    </Text>
                  </View>
                ))}
              </View>
            ) : (
              <Text style={{ fontSize: 10, color: '#9CA3AF', fontStyle: 'italic' }}>
                No hay reparaciones que realizar
              </Text>
            )}
          </View>

        </View>
      </View>
      
      
      {/* SECCIÓN 2: Tabla de Información Detallada */}
      <View style={styles.shadowBox}>
        <Text style={styles.title}>Información Detallada</Text>

        <View style={styles.table}>
          {/* Encabezado de la tabla */}
          <View style={[styles.tableRow, styles.tableHeader]}>
            <Text style={styles.tableColHeader}>INFORMACIÓN</Text>
            <Text style={styles.tableColHeader}>DATO</Text>
          </View>
          
          {/* Filas de la tabla */}
          <View style={styles.tableRow}>
            <Text style={styles.tableCol}>Precio Previo Reporte</Text>
            <Text style={styles.tableCol}>
              {formatCurrency(content.preReportPrice, content.Currency)}
            </Text>
          </View>

          <View style={styles.tableRow}>
            <Text style={styles.tableCol}>Precio Final</Text>
            <Text style={styles.tableCol}>
              {formatCurrency(content.finalPrice, content.Currency)}
            </Text>
          </View>

          <View style={[styles.tableRow, { borderBottomWidth: 0 }]}> {/* Última fila sin borde inferior */}
            <Text style={styles.tableCol}>Fecha</Text>
            <Text style={styles.tableCol}>
              {content.CreatedAt}
            </Text>
          </View>
          
        </View>
      </View>
      
    </Page>
  </Document>
);