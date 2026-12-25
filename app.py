import streamlit as st

st.set_page_config(page_title="Bionoxa Pharmaceuticals", layout="wide")

# Header with Logo
col1, col2 = st.columns([1, 5])
with col1:
    st.image("logo.png", width=110)
with col2:
    st.title("BIONOXA PHARMACEUTICALS")
    st.caption("Trusted Healthcare Innovation & Quality Formulations")

st.divider()

# Leadership Section
st.header("Our Leadership & Personalities")
st.subheader("Mr. [Father's Full Name] — Founder & Managing Director")
st.write("Dedicated to delivering safe, effective, and WHO-GMP certified medicines.")

st.divider()

# Medicines Section
st.header("Featured Medicines")
med1, med2 = st.columns(2)

with med1:
    st.subheader("BIONOX-P 650")
    st.write("**Composition:** Paracetamol IP 650 mg")
    st.write("Effective relief from fever, headache, and body pain.")

with med2:
    st.subheader("NOXAPAN-DSR")
    st.write("**Composition:** Pantoprazole 40 mg + Domperidone 30 mg SR")
    st.write("Sustained relief from acidity and GERD.")
