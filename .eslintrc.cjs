{
    "env": {
        "browser": true,
            "es2021": true
    },
    "extends": [
        "eslint:recommended",
        "plugin:react/recommended",
        "plugin:react/jsx-runtime"
    ],
        "ignorePatterns": ["dist", ".eslintrc.cjs"],
            "parserOptions": {
        "ecmaVersion": "latest",
            "sourceType": "module",
                "ecmaFeatures": {
            "jsx": true
        }
    },
    "settings": {
        "react": {
            "version": "18.2"
        }
    },
    "plugins": ["react-refresh"],
        "rules": {
        "react/jsx-no-target-blank": "off",
            "react-refresh/only-export-components": [
                "warn",
                {
                    "allowConstantExport": true
                }
            ]
    }
}
