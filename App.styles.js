import { StyleSheet } from "react-native";
import { colors } from "./src/styles/colors";


export const styles = StyleSheet.create({

    container:{
        flex: 1,
        backgroundColor: colors.background
    },

    scrollView: {
        flexGrow: 1
    },

    content: {
        flex: 1,
        paddingHorizontal: 24,
        paddingTop: 24,
        paddingBottom: 24
    },

    header: {
        marginBottom: 18
    },

    title: {
        fontSize: 32,
        fontWeight: "bold",
        color: colors.text,
        marginBottom: 8
    },

    subTitle: {
        color: colors.textSecondary,
        fontSize: 16
    },

    card: {
        backgroundColor: colors.cardBackground,
        borderRadius: 16,
        padding: 24,
        marginBottom: 18
    },

    label: {
        color: colors.textSecondary,
        marginBottom: 8,
        fontSize: 14
    },

    currencyGrid: {
        flexDirection: "row",
        flexWrap: "wrap",
        marginHorizontal: -4,
        marginBottom: 12,
        alignItems: "center",
        justifyContent: "flex-start"
    },

    swapButtom: {
        backgroundColor: colors.inputBackground,
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 12,
        marginBottom: 18,
        alignItems: "center"
    },

    swapButtomText: {
        color: "#fff",
        textAlign: "center",
        fontSize: 18,
        fontWeight: "600"
    },

    svg: {
        width: 24,
        height: 24,
        color: "#fff"
    },

    convertButtom: {
        backgroundColor: colors.primary,
        paddingVertical: 16,
        paddingHorizontal: 24,
        borderRadius: 12,
        marginBottom: 18,
        alignItems: "center"
    },

    convertButtomDisabled: {
        backgroundColor: colors.disabled,
    }


})