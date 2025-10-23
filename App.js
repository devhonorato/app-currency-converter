import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button } from './src/components/Button';
import { styles } from './App.styles';
import { currencies } from './src/constants/currencies';
import { Input } from './src/components/Input';
import Svg, { Path } from "react-native-svg";
import { ResultCard } from './src/components/ResultCard';
import { exchangeRateApi } from './src/services/api';
import { useState } from 'react';
import { convertCurrency } from './src/utils/convertCurrency';

export default function App() {

  const [ amount, setAmount ] = useState("");
  const [ fromCurrency, setFromCurrency ] = useState("USD");
  const [ toCurrency, setToCurrency ] = useState("BRL");
  const [ result, setResult ] = useState("");
  const [ loading, setLoadind ] = useState(false);
  const [ exchangeRate, setExchangeRate ] = useState(null);
  

  async function fetchExchangeRate() {
    try {
      setLoadind(true)
      if(!amount) return;
      const data = await exchangeRateApi(fromCurrency);
      const rate = data.rates[toCurrency];
      setExchangeRate(rate);
      const convertedAmount = convertCurrency(amount, rate);
      setResult(convertedAmount);
    } catch (error) {
      alert("Erro, tente novamente mais tarde.");
    } finally {
      setLoadind(false);
    }
  }

  function swapCurrency() {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setResult('');
  }

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0f172a' }}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={StatusBar.currentHeight || 0}
      >
        <ScrollView style={styles.scrollView}>
          <View style={styles.content}>
            <StatusBar style="light" />

            <View style={styles.header}>
              <Text style={styles.title}> Conversor de Moedas </Text>
              <Text style={styles.subTitle}> Converta valores entre diferentes moedas</Text>
            </View>

            <View style={styles.card}>
              <Text style={styles.label}>De:</Text>

              <View style={styles.currencyGrid}>
                {
                  currencies.map(currency => (
                    <Button 
                      key={currency.code}
                      variant='primary'
                      currency={currency}
                      onPress={()=>setFromCurrency(currency.code)}
                      isdSelected={fromCurrency === currency.code ? true : false}
                    ></Button>
                  ))
                }
              </View>
              
              <Input label="Valor:" value={amount} onChangeText={setAmount}/>

              <TouchableOpacity style={styles.swapButtom} onPress={swapCurrency}>
                <Svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" style={styles.svg}>
                  <Path stroke-linecap="round" stroke-linejoin="round" d="M3 7.5 7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5" />
                </Svg>
              </TouchableOpacity>

              <Text style={styles.label}>
                Para:
              </Text>

              <View style={styles.currencyGrid}>
                {
                  currencies.map(currency => (
                    <Button 
                      key={currency.code}
                      variant='secondary'
                      currency={currency}
                      onPress={()=>setToCurrency(currency.code)}
                      isdSelected={toCurrency === currency.code ? true : false}
                    ></Button>
                  ))
                }
              </View>
            </View>

            <TouchableOpacity 
              style={[styles.convertButtom, (!amount || loading) && styles.convertButtomDisabled]}
              onPress={fetchExchangeRate}
              disabled={!amount || loading}
            >
              {
                loading 
                ? (
                  <ActivityIndicator color="white"/>
                ) 
                :(
                  <Text style={styles.swapButtomText}>
                    Converter
                  </Text>
                )
              }
              
            </TouchableOpacity>

            <ResultCard 
              exchangeRate={exchangeRate}
              result={result}
              fromCurrency={fromCurrency}
              toCurrency={toCurrency}
              currencies={currencies}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

