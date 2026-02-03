import { api } from '@/convex/_generated/api';
import useTheme from '@/hooks/useTheme';
import Ionicons from '@expo/vector-icons/Ionicons';
import { useMutation } from 'convex/react';
import { LinearGradient } from 'expo-linear-gradient';
import React, { useState } from 'react';
import { Alert, TextInput, TouchableOpacity, View } from 'react-native';
import { createHomeStyles } from '../assets/styles/home.styles';

const TodoInput = () => {
    const { colors } = useTheme();
    const homeStyles = createHomeStyles(colors);

    const [newTodo, setNewTodo] = useState('');
    const addTodo = useMutation(api.todos.addTodo);

    const handleAddTodo = async () => {
        if (newTodo.trim().length === 0) {
            return;
        }
        try {
            await addTodo({ text: newTodo.trim() });
            setNewTodo('');
        } catch (error) {
            console.error("Failed to add todo:", error);
            Alert.alert("Error", "Could not add todo. Please try again.");
        }
    }

    return (
        <View style={homeStyles.inputSection}>
            <View style={homeStyles.inputWrapper}>
                <TextInput
                    style={homeStyles.input}
                    placeholder="Add a new todo..."
                    placeholderTextColor={colors.textMuted}
                    value={newTodo}
                    onChangeText={setNewTodo}
                    onSubmitEditing={handleAddTodo}
                    multiline
                    returnKeyType="done"
                />

                {/* Button to add todo */}
                <TouchableOpacity onPress={handleAddTodo} activeOpacity={0.8} disabled={!newTodo.trim()} style={homeStyles.addButton}>
                    <LinearGradient
                        colors={newTodo.trim() ? colors.gradients.primary : colors.gradients.muted}
                        style={[homeStyles.addButton, !newTodo.trim() && homeStyles.addButtonDisabled]}>
                        <Ionicons name="add" size={24} color={colors.text} />
                    </LinearGradient>
                </TouchableOpacity>
            </View>
        </View>
    )
}

export default TodoInput