import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, Button, TextInput, ScrollView } from 'react-native';

export default function UseEffectTaskScreen() {
  const [contador, setContador] = useState<number>(0);
  const [texto, setTexto] = useState<string>('');

  /* =====================================================================
   * useEffect sin arreglo de dependencias
   * 
   * DEFINICIÓN: Sin importar el estado y actualizacion de la pantalla
   * permanesera corriendo.
   * 
   * RECOMENDACIÓN DE USO: Se utiliza en casos muy específicos donde 
   * los objetos o ibrerias se actualizan constantemente.
   * ===================================================================== */
  useEffect(() => {
    console.log("🟣 [Sin dependencias] -> El componente se renderizó (montaje o actualización).");
  });

  /* =====================================================================
   * useEffect con arreglo de dependencias VACÍO ([])
   * 
   * DEFINICIÓN: Al pasar un arreglo vacío le dice a React que este 
   * efecto no depende de ningún valor cambiante. Lo que significa que se ejecuta 
   * una unica vez durante el ciclo de vida del componente unicamente al montarse.
   * 
   * RECOMENDACIÓN DE USO: Es muy util para la configuración inicial de la 
   * pantalla, como hacer peticiones GET a una API, inicializar 
   * temporizadores, o suscribirse a eventos globales.
   * ===================================================================== */
  useEffect(() => {
    console.log("🟢 [Dependencias vacías] -> El componente se montó por primera vez.");
  }, []);

  /* =====================================================================
   * useEffect con arreglo de dependencias (estado específico)
   * 
   * DEFINICIÓN: Este efecto analiza exclusivamente las variables dentro 
   * de su arreglo. Solo se ejecutará si el 
   * valor de esa variable cambia entre un renderizado y otro.
   * 
   * RECOMENDACIÓN DE USO: Se recomienda cuando una acción secundaria 
   * debe desencadenarse estrictamente por el cambio de un dato 
   * en particular. Por ejemplo: guardar automáticamente un formulario 
   * cuando el usuario edita un campo, o mostrar una alerta al llegar a 
   * cierto límite en un contador.
   * ===================================================================== */
  useEffect(() => {
    console.log(`🔵 [Con dependencias] -> El contador cambió a: ${contador}`);
  }, [contador]);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Tarea: Hook useEffect</Text>

      <View style={styles.section}>
        <Text style={styles.label}>Contador actual: {contador}</Text>
        <Button 
          title="Incrementar Contador" 
          onPress={() => setContador(contador + 1)} 
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.label}>Prueba de Re-render:</Text>
        <Text style={styles.instructions}>
          Escribe aquí para provocar renders. Observa la consola: el useEffect sin 
          dependencias se ejecutará por cada letra, pero el del contador no.
        </Text>
        <TextInput
          style={styles.input}
          placeholder="Escribe algo..."
          value={texto}
          onChangeText={setTexto}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 30,
    color: '#333',
  },
  section: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 10,
    marginBottom: 20,
    elevation: 2, 
    shadowColor: '#000', 
    shadowOpacity: 0.1,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
  },
  label: {
    fontSize: 18,
    marginBottom: 10,
    fontWeight: '600',
    color: '#444',
  },
  instructions: {
    fontSize: 14,
    color: '#666',
    marginBottom: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CCC',
    borderRadius: 5,
    padding: 10,
    fontSize: 16,
    backgroundColor: '#FAFAFA',
  },
  consoleHint: {
    marginTop: 10,
    padding: 15,
    backgroundColor: '#FFF3CD',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#FFEEBA',
  },
  hintText: {
    color: '#856404',
    fontSize: 14,
    textAlign: 'center',
  }
});