## CS424: Homework Assignemnt 4 ## 

### Dataset: Chicago Energy Benchmarking Data
Link to the dataset: 
https://data.cityofchicago.org/Environment-Sustainable-Development/Chicago-Energy-Benchmarking/xq83-jr8c/about_data

### The Dataset & It's Key Attributes: 
The Chicago Energy Benchmarking dataset provided us with real life data conservancy rates. The City of Chicago's ordinance requires buildings over 50,000 sq ft to track, report, verify their annual energy consumption. This dataset comprises of comprehensive information on thousands of Chicago properties. 
Some of this information includes Data Year, ID, Chicago Energy Rating, Year Built and categorical data such as Property Name, Reporting Status, Address, ZIP Code. Overall dataset contains various attributes (columns) that describe different characteristics of each property.

![Interactive Demonstration](HW_Demo.gif)
*GIF: Demo of linked interactions and  brushing across the PCA scatterplot, bar chart, and Chicago map views on the local host*

## How we constructed embeddings (features used, tools, parameter choices also includes the changes we made)?
To construct our embeddings, each building was represented as a numerical vector that combines contextual and performance characteristics. 
In the first iteration, ZIP codes were used as categorical features. However, this led to very sparse embeddings and poor cluster separation. To address this, we replaced ZIP codes with broader community area groupings, improving interpretability and cluster cohesion. In a second iteration, we observed that unnormalized energy use values caused distortion in the PCA projection, as outliers dominated the embedding space. After applying normalization and log-scaling, the clusters became more balanced, revealing clearer groupings of buildings with similar energy efficiency patterns.

We started teh process by cleaning the data, which included eliminating missing entries, standardizing numerical columns, and guaranteeing consistent units, was the first step in the process. While numerical columns were normalized to prevent any one aspect from dominating the others, categorical data, such as property type and community area, were one-hot encoded.  Key characteristics such as the ENERGY STAR Score, Site EUI, Natural Gas Use, Electricity Use, Gross Floor Area, Year Built, and Community Area were integrated into the embedding. The outcome was saved in a file named embeddings.csv, where each column represents a feature dimension and each row represents a building.

### How we implmented Dimensionality reduction method(s) used and rationale:
We used Dimensionalty Reduction by using a Principal Component Analysis (PCA). This was used used to reduce the embeddings' dimensionality into two dimensions so that they could be explored visually. We chose thsi because of its interpretability, stability, and capacity to maintain significant patterns of variance in the data. Two main components, PCA 1 and PCA 2, were produced by it's projection. These components allowed us to establish a two-dimensional embedding space where buildings with comparable energy profiles appear adjacent to one another. We saved reduced dataset as embeddings_2d.csv.

### How we implemented encodings, interactions, and initial findings (e.g., discovered clusters, outliers, patterns):
We implemented the final visualization interface by integrating the three main coordinated views built using Vega-Lite. 
This visualization is a PCA embedding scatterplot in which the ENERGY STAR Score of each building is shown as a point.  

In order to investigate regional trends in energy efficiency, the first spatial view visualization combines a map of Chicago with a linked community bar chart.  
![Linked Map and Community View](zipcode_bar.png)
*Visual 1:  Spatial map of Chicago communities linked with average ENERGY STAR Scores.*

In order to facilitate cross-category comparison, the second is a bar chart that displays average ENERGY STAR Scores by property type with the PCA scatterplot. 

![PCA Viz](pca.png)
*Visual 2 & 3: Highlights PCA embedding colored by ENERGY STAR Score, showing clusters of buildings with similar energy performance.*

The interaction is two-way: choosing a property type highlights matching points in the embedding, and brushing or choosing a cluster in the PCA scatterplot filters the bar chart.  Users can investigate the connections between performance, building type, and location thanks to these features. 


## Summry list of the steps we followed to build embeddings:
1. Removed missing and entries.
2. Standardized numeric columns and ensured they implemented consistent units.
3. One-hot encoded categorical features (e.g., property type, community area).
4. Normalized all numeric features to a 0–1 range.
5. Combined all features into a unified embedding matrix.
6. Saved final result as `embeddings.csv`.


### A brief explanation of how your standalone HTML interface is organized:
There are four main components that make up our standalone HTML interface. 

### index.html: 
Each visualization's containers and page structure are specified in the index.html file.  

### style.css: 
In order to preserve visual coherence, the style.css file manages layout, background color, and styling using a pastel lilac tone (#f3eefc). 

### main.js: 
The Vega-Lite visuals are defined in the main.js module, which also connects view interactions.  

### linked_map_bar.json:
The preprocessed specs for the map and community bar chart are contained in the linked_map_bar.json file.  

### Link to the website: 
The website is accessible via a browser at: 
http://localhost:8000

This is provided locally by a Python HTTP server that can belaunched with the command python -m http.server

### Concluding Analysis: 
We were able to create structural trends in Chicago's building energy performance were shown by the embeddings and related visualizations.

For the PCA visuals and analysis, buildings with higher ENERGY STAR scores tended to cluster together, indicating similar efficiency traits like greater upkeep and more recent construction. 
For larger or older properties, on the other hand, seemed more distributed and typically had lower efficiency scores, suggesting more performance variability. 

The community-level map showed that older South and West Side neighborhoods had lower average scores, whereas downtown and North Side districts had higher average ratings, perhaps as a result of recent renovations over teh years and Chicago's contemporary infrastructure. The linked bar chart highlighted that office buildings were the most significant consumers of energy. 

Educational buildings often performed better than residential and mixed-use types, according to the accompanying bar chart.  When taken as a whole, these perspectives show significant categorical and spatial patterns in Chicago's energy efficiency environment. Therefore, these results show how Chicago's total energy efficiency landscape is shaped by the combination of building type, age, and geography.


**All files discussed and additional files are attached in the GitHub repository**




