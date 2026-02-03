import useTheme from '@/hooks/useTheme'
import Icons from '@expo/vector-icons/Ionicons'
import { Tabs } from 'expo-router'
import React from 'react'

export default function TabsLayout() {
    const { isDarkMode, colors } = useTheme()
    return (
        <Tabs screenOptions={{
            tabBarActiveTintColor: colors.primary,
            tabBarInactiveTintColor: colors.textMuted,
            tabBarStyle: {
                backgroundColor: colors.surface,
                borderTopWidth: 1,
                borderTopColor: colors.border,
                height: 90,
                paddingBottom: 30,
                paddingTop: 10
            },
            tabBarLabelStyle: {
                fontSize: 12,
                fontWeight: '600'
            },
            headerShown: false
        }}>
            <Tabs.Screen
                name="index"
                options={{
                    title: 'Todos', tabBarIcon: ({ color, size }) => (
                        <Icons name="flash" size={size} color={color} />
                    )
                }} />
            <Tabs.Screen name="settings" options={{
                title: 'Settings', tabBarIcon: ({ color, size }) => (
                    <Icons name="settings" size={size} color={color} />
                )
            }} />
        </Tabs>
    )
}