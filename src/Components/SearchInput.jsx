
import './SearchInput.css';
import ArrowButton from "../assets/icon-arrow.svg";

export function SearchInput({
    value,
    onChange,
    handleSearch,
    loading,
    error
}) {
    return (
        <section className="search-input-section">

            <div className="search-box-and-header">

                <p className="header-p">
                    IP Address Tracker
                </p>

                <form className="input-and-btn-div" onSubmit={handleSearch}>
                    <input
                        type="text"
                        className="search-bar"
                        placeholder="Search for any IP address or domain"
                        value={value}
                        onChange={(e) => onChange(e.target.value)}
                        disabled={loading}
                    />

                    <button
                        className="search-btn"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? (
                            <span>Searching...</span>
                        ) : (
                            <img
                                src={ArrowButton}
                                alt="Search"
                                className="arrow-btn"
                            />
                        )}
                    </button>
                </form>

                {error && (
                    <p className="search-error" role="alert">
                        {error}
                    </p>
                )}

            </div>

        </section>
    );
}
