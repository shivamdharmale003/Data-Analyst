# app.py
import pandas as pd
import numpy as np
from sklearn.linear_model import LinearRegression
import plotly.express as px
from dash import Dash, dcc, html, Input, Output

# Load dataset
df = pd.read_csv("sales_data.csv")
df['Date'] = pd.to_datetime(df['Date'])

# Descriptive Analysis
summary = df.describe()
total_sales_by_region = df.groupby('Region')['Sales'].sum().reset_index()
total_quantity_by_product = df.groupby('Product')['Quantity'].sum().reset_index()
sales_trend = df.groupby('Date')['Sales'].sum().reset_index()

# Predictive Analysis: Predict future sales (linear regression)
df['Day'] = (df['Date'] - df['Date'].min()).dt.days
X = df[['Day']]
y = df['Sales']
model = LinearRegression()
model.fit(X, y)

# Predict next 30 days
future_days = pd.DataFrame({'Day': np.arange(df['Day'].max()+1, df['Day'].max()+31)})
future_sales = model.predict(future_days)
future_dates = pd.date_range(df['Date'].max() + pd.Timedelta(days=1), periods=30)
predicted_df = pd.DataFrame({'Date': future_dates, 'Predicted_Sales': future_sales})

# Initialize Dash app
app = Dash(__name__)

app.layout = html.Div([
    html.H1("Sales Dashboard", style={'textAlign': 'center'}),

    # Dropdown to filter region
    html.Div([
        html.Label("Select Region:"),
        dcc.Dropdown(
            id='region-dropdown',
            options=[{'label': r, 'value': r} for r in df['Region'].unique()],
            value=df['Region'].unique().tolist(),
            multi=True
        )
    ], style={'width': '50%', 'margin': 'auto'}),

    # Bar chart: Sales by Region
    dcc.Graph(id='sales-by-region'),

    # Line chart: Sales Trend
    dcc.Graph(id='sales-trend'),

    # Pie chart: Quantity by Product
    dcc.Graph(id='quantity-by-product'),

    # Predictive Sales
    dcc.Graph(
        figure=px.line(predicted_df, x='Date', y='Predicted_Sales', title='Predicted Sales for Next 30 Days')
    )
])


# Callbacks to filter charts based on region
@app.callback(
    Output('sales-by-region', 'figure'),
    Output('sales-trend', 'figure'),
    Output('quantity-by-product', 'figure'),
    Input('region-dropdown', 'value')
)
def update_charts(selected_regions):
    filtered_df = df[df['Region'].isin(selected_regions)]

    fig1 = px.bar(
        filtered_df.groupby('Region')['Sales'].sum().reset_index(),
        x='Region', y='Sales', title='Total Sales by Region'
    )

    fig2 = px.line(
        filtered_df.groupby('Date')['Sales'].sum().reset_index(),
        x='Date', y='Sales', title='Sales Trend Over Time'
    )

    fig3 = px.pie(
        filtered_df.groupby('Product')['Quantity'].sum().reset_index(),
        names='Product', values='Quantity', title='Quantity Sold by Product'
    )

    return fig1, fig2, fig3


# Run app
if __name__ == '__main__':
    app.run(debug=True)
