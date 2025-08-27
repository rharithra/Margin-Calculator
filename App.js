import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

export default function App() {
  const [investment, setInvestment] = useState('');
  const [targetProfitPercent, setTargetProfitPercent] = useState('');
  const [monthlyExpenses, setMonthlyExpenses] = useState('');
  const [monthlyTurnover, setMonthlyTurnover] = useState('');
  const [monthlyProfit, setMonthlyProfit] = useState('');
  const [results, setResults] = useState(null);

  const calculateMargin = () => {
    // Validate inputs
    if (!investment || !targetProfitPercent || !monthlyExpenses || !monthlyTurnover || !monthlyProfit) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    const investmentAmt = parseFloat(investment);
    const targetPercent = parseFloat(targetProfitPercent);
    const monthlyExp = parseFloat(monthlyExpenses);
    const monthlyTurn = parseFloat(monthlyTurnover);
    const monthlyProf = parseFloat(monthlyProfit);

    // Validate numeric inputs
    if (isNaN(investmentAmt) || isNaN(targetPercent) || isNaN(monthlyExp) || isNaN(monthlyTurn) || isNaN(monthlyProf)) {
      Alert.alert('Error', 'Please enter valid numbers');
      return;
    }

    // Calculate based on Excel logic
    const annualTargetProfit = (investmentAmt * targetPercent) / 100;
    const annualExpenses = monthlyExp * 12;
    const annualTurnover = monthlyTurn * 12;
    const annualProfit = monthlyProf * 12;
    const requiredGrossProfit = annualTargetProfit + annualExpenses;
    const requiredMarginOnSales = (requiredGrossProfit / annualTurnover) * 100;
    const turnoverTimes = annualTurnover / investmentAmt;

    setResults({
      annualTargetProfit: annualTargetProfit.toFixed(2),
      annualExpenses: annualExpenses.toFixed(2),
      annualTurnover: annualTurnover.toFixed(2),
      annualProfit: annualProfit.toFixed(2),
      requiredGrossProfit: requiredGrossProfit.toFixed(2),
      requiredMarginOnSales: requiredMarginOnSales.toFixed(2),
      turnoverTimes: turnoverTimes.toFixed(2),
    });
  };

  const clearAll = () => {
    setInvestment('');
    setTargetProfitPercent('');
    setMonthlyExpenses('');
    setMonthlyTurnover('');
    setMonthlyProfit('');
    setResults(null);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.title}>Wholesale Margin Calculator</Text>
        <Text style={styles.subtitle}>Calculate Required Margin on Sales</Text>

        <View style={styles.inputContainer}>
          <Text style={styles.label}>Investment Amount (₹)</Text>
          <TextInput
            style={styles.input}
            value={investment}
            onChangeText={setInvestment}
            placeholder="Enter investment amount"
            keyboardType="numeric"
          />

          <Text style={styles.label}>Target Profit/Year (%)</Text>
          <TextInput
            style={styles.input}
            value={targetProfitPercent}
            onChangeText={setTargetProfitPercent}
            placeholder="Enter target profit percentage"
            keyboardType="numeric"
          />

          <Text style={styles.label}>Monthly Expenses (₹)</Text>
          <TextInput
            style={styles.input}
            value={monthlyExpenses}
            onChangeText={setMonthlyExpenses}
            placeholder="Enter monthly expenses"
            keyboardType="numeric"
          />

          <Text style={styles.label}>Monthly Turnover/Sales (₹)</Text>
          <TextInput
            style={styles.input}
            value={monthlyTurnover}
            onChangeText={setMonthlyTurnover}
            placeholder="Enter monthly turnover"
            keyboardType="numeric"
          />

          <Text style={styles.label}>Monthly Profit (₹)</Text>
          <TextInput
            style={styles.input}
            value={monthlyProfit}
            onChangeText={setMonthlyProfit}
            placeholder="Enter monthly profit"
            keyboardType="numeric"
          />
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.calculateButton} onPress={calculateMargin}>
            <Text style={styles.buttonText}>Calculate Margin</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.clearButton} onPress={clearAll}>
            <Text style={styles.clearButtonText}>Clear All</Text>
          </TouchableOpacity>
        </View>

        {results && (
          <View style={styles.resultsContainer}>
            <Text style={styles.resultsTitle}>Calculation Results</Text>
            
            <View style={styles.resultRow}>
              <Text style={styles.resultLabel}>Annual Target Profit:</Text>
              <Text style={styles.resultValue}>{formatCurrency(results.annualTargetProfit)}</Text>
            </View>
            
            <View style={styles.resultRow}>
              <Text style={styles.resultLabel}>Annual Expenses:</Text>
              <Text style={styles.resultValue}>{formatCurrency(results.annualExpenses)}</Text>
            </View>
            
            <View style={styles.resultRow}>
              <Text style={styles.resultLabel}>Annual Turnover:</Text>
              <Text style={styles.resultValue}>{formatCurrency(results.annualTurnover)}</Text>
            </View>
            
            <View style={styles.resultRow}>
              <Text style={styles.resultLabel}>Annual Profit:</Text>
              <Text style={styles.resultValue}>{formatCurrency(results.annualProfit)}</Text>
            </View>
            
            <View style={styles.resultRow}>
              <Text style={styles.resultLabel}>Required Gross Profit:</Text>
              <Text style={styles.resultValue}>{formatCurrency(results.requiredGrossProfit)}</Text>
            </View>
            
            <View style={styles.resultRow}>
              <Text style={styles.resultLabel}>Turnover Times:</Text>
              <Text style={styles.resultValue}>{results.turnoverTimes}x</Text>
            </View>
            
            <View style={[styles.resultRow, styles.mainResult]}>
              <Text style={styles.mainResultLabel}>Required Margin on Sales:</Text>
              <Text style={styles.mainResultValue}>{results.requiredMarginOnSales}%</Text>
            </View>
          </View>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContainer: {
    padding: 20,
    paddingTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#333',
    marginBottom: 5,
  },
  subtitle: {
    fontSize: 16,
    textAlign: 'center',
    color: '#666',
    marginBottom: 30,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginBottom: 5,
    marginTop: 10,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: '#fff',
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 20,
  },
  calculateButton: {
    backgroundColor: '#4CAF50',
    padding: 15,
    borderRadius: 8,
    flex: 1,
    marginRight: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  clearButton: {
    backgroundColor: '#f44336',
    padding: 15,
    borderRadius: 8,
    flex: 1,
    marginLeft: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 2,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  clearButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  resultsContainer: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  resultsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 15,
  },
  resultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  resultLabel: {
    fontSize: 14,
    color: '#666',
    flex: 1,
  },
  resultValue: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
    textAlign: 'right',
  },
  mainResult: {
    backgroundColor: '#e8f5e8',
    padding: 10,
    borderRadius: 8,
    marginTop: 10,
    borderBottomWidth: 0,
  },
  mainResultLabel: {
    fontSize: 16,
    color: '#2e7d32',
    fontWeight: 'bold',
    flex: 1,
  },
  mainResultValue: {
    fontSize: 18,
    color: '#2e7d32',
    fontWeight: 'bold',
    textAlign: 'right',
  },
}); 